import { createClient } from '@/lib/supabase/server';
import type { AuraUserContext, AuraEvidence } from './recommendation-types';
import { listAuraWardrobeContextForCurrentUser } from '@/lib/wardrobe/service';

// ─── Deterministic intent triggers ───────────────────────────────

const STYLE_DNA_TRIGGERS = [
  'my styledna',
  'my style dna',
  'based on my style dna',
  'my body shape',
  'my fit preference',
  'my skin tone',
  'my fashion goals',
  'my style archetype',
  'my confidence',
  'my fashion risk',
  'my body type',
  'suits me best',
  'what direction suits me',
  'explain my styledna',
  'analyze my style',
];

const WARDROBE_TRIGGERS = [
  'my wardrobe',
  'from my wardrobe',
  'only clothes i own',
  'items i already own',
  'use only my clothes',
  'wardrobe gap',
  'what do i own',
  'build an outfit from my',
  'outfit using only',
  'clothes i have',
  'items in my closet',
  'what i already have',
];

/**
 * Determines if the latest user message explicitly requests StyleDNA context.
 */
export function requestsStyleDNA(latestMessage: string): boolean {
  const lower = latestMessage.toLowerCase();
  return STYLE_DNA_TRIGGERS.some(trigger => lower.includes(trigger));
}

/**
 * Determines if the latest user message explicitly requests wardrobe context.
 */
export function requestsWardrobe(latestMessage: string): boolean {
  const lower = latestMessage.toLowerCase();
  return WARDROBE_TRIGGERS.some(trigger => lower.includes(trigger));
}

/**
 * Collects verified field names from a StyleDNA record.
 * Only non-null, non-empty fields are considered verified.
 */
function collectVerifiedFields(styleDna: Record<string, unknown>): string[] {
  const fields: string[] = [];
  const fieldMap: Record<string, string> = {
    body_shape: 'body_shape',
    skin_tone: 'skin_tone',
    personality: 'personality',
    lifestyle: 'lifestyle',
    budget: 'budget',
    confidence_level: 'confidence_level',
    fashion_goals: 'fashion_goals',
    style_archetype_primary: 'style_archetype',
    fit_preference: 'fit_preference',
    fashion_risk_score: 'fashion_risk_score',
    climate_preference: 'climate_preference',
    height: 'height',
    weight: 'weight',
  };

  for (const [dbCol, fieldName] of Object.entries(fieldMap)) {
    const val = styleDna[dbCol];
    if (val !== null && val !== undefined && val !== '') {
      if (Array.isArray(val) && val.length === 0) continue;
      fields.push(fieldName);
    }
  }

  return fields;
}

/**
 * Builds the secure, structured context for Aura based on the authenticated user.
 *
 * Supports deterministic context selection: when the user's latest message
 * explicitly requests StyleDNA or wardrobe data, that context is fetched
 * before model generation — not relying solely on optional tool calls.
 *
 * Security:
 * - Only uses the authenticated user's ID from Supabase.
 * - Never accepts arbitrary user IDs from the client.
 * - Limits wardrobe item exposure to 50.
 * - Never logs private values.
 */
export async function buildAuraContext(
  latestUserMessage?: string
): Promise<AuraUserContext | null> {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  // Basic profile
  const profile = {
    displayName: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0],
  };

  // Determine what context to fetch based on the user's explicit request
  const wantsStyleDNA = latestUserMessage ? requestsStyleDNA(latestUserMessage) : false;
  const wantsWardrobe = latestUserMessage ? requestsWardrobe(latestUserMessage) : false;

  // Evidence tracking
  const evidence: AuraEvidence = {
    styleDNAAvailable: false,
    styleDNAUsed: false,
    wardrobeAvailable: false,
    wardrobeUsed: false,
    verifiedFields: [],
    wardrobeItemCount: 0,
    contextBasis: 'general',
  };

  let styleDNA = undefined;
  let wardrobeSummary = undefined;

  // ── Fetch StyleDNA when explicitly requested ───────────────────
  if (wantsStyleDNA) {
    const { data: styleDnaData, error: dnaError } = await supabase
      .from('style_dna')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!dnaError && styleDnaData) {
      evidence.styleDNAAvailable = true;
      const verified = collectVerifiedFields(styleDnaData);
      evidence.verifiedFields = verified;

      if (verified.length > 0) {
        evidence.styleDNAUsed = true;
        styleDNA = {
          height: styleDnaData.height || undefined,
          weight: styleDnaData.weight || undefined,
          bodyShape: styleDnaData.body_shape || undefined,
          skinTone: styleDnaData.skin_tone || undefined,
          lifestyle: styleDnaData.lifestyle || undefined,
          budget: styleDnaData.budget || undefined,
          personality: styleDnaData.personality || undefined,
          confidenceLevel: styleDnaData.confidence_level ?? undefined,
          fashionGoals: styleDnaData.fashion_goals || undefined,
          styleArchetype: styleDnaData.style_archetype_primary || undefined,
          fitPreference: styleDnaData.fit_preference || undefined,
          fashionRiskScore: styleDnaData.fashion_risk_score ?? undefined,
          climatePreference: styleDnaData.climate_preference || undefined,
        };
      }
    } else {
      evidence.styleDNAAvailable = false;
    }
  }

  if (wantsWardrobe) {
    try {
      const { availableItems: wardrobeData, laundryOnly, verifiedOwnedItemCount, laundryItemCount } = await listAuraWardrobeContextForCurrentUser(50);
      evidence.wardrobeAvailable = true;
      evidence.wardrobeItemCount = wardrobeData.length;
      evidence.verifiedOwnedItemCount = verifiedOwnedItemCount;
      evidence.laundryItemCount = laundryItemCount;

      if (wardrobeData.length > 0) {
        evidence.wardrobeUsed = true;

        const categories: Record<string, number> = {};
        const colorCounts: Record<string, number> = {};

        wardrobeData.forEach(item => {
          if (item.category) {
            categories[item.category] = (categories[item.category] || 0) + 1;
          }
          if (item.primaryColor) {
            colorCounts[item.primaryColor] = (colorCounts[item.primaryColor] || 0) + 1;
          }
        });

        const dominantColors = Object.entries(colorCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(entry => entry[0]);

        wardrobeSummary = {
          itemCount: wardrobeData.length,
          categories,
          dominantColors,
          laundryOnly,
          availableItems: wardrobeData,
        };
      }
      // wardrobeData is empty: evidence.wardrobeAvailable=true, wardrobeItemCount=0, wardrobeUsed=false
    } catch {
      evidence.wardrobeAvailable = false;
    }
  }

  // Determine context basis
  if (evidence.styleDNAUsed && evidence.wardrobeUsed) {
    evidence.contextBasis = 'style_dna_and_wardrobe';
  } else if (evidence.styleDNAUsed) {
    evidence.contextBasis = 'style_dna';
  } else if (evidence.wardrobeUsed) {
    evidence.contextBasis = 'wardrobe';
  } else {
    evidence.contextBasis = 'general';
  }

  return {
    profile,
    styleDNA,
    wardrobeSummary,
    evidence,
  };
}
