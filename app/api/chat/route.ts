import { createClient } from '@/lib/supabase/server';
import { auraTools } from '@/lib/ai/tools';
import { AURA_SYSTEM_PROMPT } from '@/lib/aura/prompts';
import { generateAuraResponse } from '@/lib/ai/model-router';
import { buildAuraContext } from '@/lib/aura/context-builder';
import type { AuraEvidence } from '@/lib/aura/recommendation-types';
import {
  AuraNoProvidersConfiguredError,
  AuraAllProvidersFailedError,
} from '@/lib/ai/errors';

// Next.js route segment config
export const maxDuration = 60;

// ─── Message validation types ────────────────────────────────────

type AuraModelMessage = {
  role: 'user' | 'assistant';
  content: string;
};

// ─── Constants ───────────────────────────────────────────────────

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 32_000;
const MAX_TOTAL_CONTENT_LENGTH = 200_000;

// ─── Safe development observability ─────────────────────────────

function logContextSafely(evidence: AuraEvidence, taskHint: string) {
  if (process.env.AURA_DEBUG_CONTEXT !== 'true') return;

  console.info('[Aura Context]', {
    taskType: taskHint,
    styleDNARequested: evidence.styleDNAUsed || evidence.styleDNAAvailable,
    styleDNAAvailable: evidence.styleDNAAvailable,
    styleDNAUsed: evidence.styleDNAUsed,
    wardrobeRequested: evidence.wardrobeUsed || evidence.wardrobeAvailable,
    wardrobeAvailable: evidence.wardrobeAvailable,
    wardrobeUsed: evidence.wardrobeUsed,
    wardrobeItemCount: evidence.wardrobeItemCount,
    verifiedFieldCount: evidence.verifiedFields.length,
    contextBasis: evidence.contextBasis,
  });
}

// ─── Context injection into system prompt ────────────────────────

function buildContextPromptSection(context: {
  profile: { displayName?: string };
  styleDNA?: Record<string, unknown>;
  wardrobeSummary?: {
    itemCount: number;
    categories: Record<string, number>;
    dominantColors: string[];
    laundryOnly?: boolean;
    availableItems: unknown[];
  };
  evidence: AuraEvidence;
}): string {
  let section = '\n\n--- USER CONTEXT (USE AS EVIDENCE, DO NOT EXPOSE RAW DATA) ---\n';

  section += `Profile: ${context.profile.displayName || 'User'}\n`;
  section += `Context basis: ${context.evidence.contextBasis}\n`;

  if (context.evidence.styleDNAUsed && context.styleDNA) {
    section += `Verified fields: ${context.evidence.verifiedFields.join(', ')}\n`;

    // Only include non-null verified fields
    const dna = context.styleDNA;
    const safeFields: string[] = [];
    for (const field of context.evidence.verifiedFields) {
      const fieldMap: Record<string, string> = {
        body_shape: 'bodyShape',
        skin_tone: 'skinTone',
        personality: 'personality',
        lifestyle: 'lifestyle',
        budget: 'budget',
        confidence_level: 'confidenceLevel',
        fashion_goals: 'fashionGoals',
        style_archetype: 'styleArchetype',
        fit_preference: 'fitPreference',
        fashion_risk_score: 'fashionRiskScore',
        climate_preference: 'climatePreference',
        height: 'height',
        weight: 'weight',
      };
      const key = fieldMap[field];
      if (key && dna[key] !== undefined && dna[key] !== null) {
        const val = dna[key];
        safeFields.push(`${field}: ${Array.isArray(val) ? val.join(', ') : val}`);
      }
    }
    section += `StyleDNA (verified): ${safeFields.join(' | ')}\n`;
    section += `IMPORTANT: Only reference fields listed above as verified user facts. All other personalization is unverified.\n`;
  } else if (context.evidence.styleDNAAvailable === false && context.evidence.contextBasis !== 'general') {
    section += `StyleDNA: Not available for this user. Do not invent personalization.\n`;
  } else {
    section += `StyleDNA: Not requested for this message. Do not reference personal body or style attributes.\n`;
  }

  if (context.evidence.wardrobeUsed && context.wardrobeSummary) {
    section += `Wardrobe: ${context.wardrobeSummary.itemCount} items found.\n`;
    section += `Categories: ${JSON.stringify(context.wardrobeSummary.categories)}\n`;
    section += `Dominant colors: ${context.wardrobeSummary.dominantColors.join(', ')}\n`;
    section += `Items: ${JSON.stringify(context.wardrobeSummary.availableItems)}\n`;
    if (context.wardrobeSummary.laundryOnly) {
      section += `IMPORTANT: All listed wardrobe items are marked as laundry. Say "I found saved wardrobe items, but they are currently marked as in laundry." Do not treat them as currently available.\n`;
    } else {
      section += `IMPORTANT: Build outfits using ONLY items listed above with status "available". Do not treat laundry items as currently wearable. Do not invent owned items.\n`;
    }
  } else if (context.evidence.wardrobeAvailable && context.evidence.wardrobeItemCount === 0) {
    section += `Wardrobe: Queried successfully but ZERO items found. Say "I checked your saved wardrobe, but no usable items are currently stored." Do NOT say "unknown".\n`;
  } else if (context.evidence.wardrobeAvailable === false && context.evidence.contextBasis !== 'general') {
    section += `Wardrobe: Query failed. Say "I could not access your wardrobe right now."\n`;
  } else {
    section += `Wardrobe: Not queried for this message. Do not mention wardrobe status.\n`;
  }

  section += `----------------------------------------------------------`;
  return section;
}

// ─── Route handler ───────────────────────────────────────────────

export async function POST(req: Request) {
  try {
    // 1. Parse request JSON
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response('Invalid JSON', { status: 400 });
    }

    if (!body || typeof body !== 'object') {
      return new Response('Invalid request body', { status: 400 });
    }

    const { messages } = body as Record<string, unknown>;

    // 2. Validate messages
    if (!messages || !Array.isArray(messages)) {
      return new Response(
        'Invalid payload: messages must be an array',
        { status: 400 }
      );
    }

    if (messages.length === 0) {
      return new Response(
        'Invalid payload: at least 1 message is required',
        { status: 400 }
      );
    }

    if (messages.length > MAX_MESSAGES) {
      return new Response(
        `Invalid payload: maximum ${MAX_MESSAGES} messages allowed`,
        { status: 400 }
      );
    }

    const validatedMessages: AuraModelMessage[] = [];
    let totalContentLength = 0;

    for (const msg of messages) {
      if (!msg || typeof msg !== 'object') {
        return new Response('Invalid message format', { status: 400 });
      }

      const { role, content } = msg as Record<string, unknown>;

      if (role !== 'user' && role !== 'assistant') {
        return new Response(
          'Role must be user or assistant',
          { status: 400 }
        );
      }

      if (typeof content !== 'string' || !content.trim()) {
        return new Response(
          'Content must be a non-empty string',
          { status: 400 }
        );
      }

      const trimmedContent = content.trim();

      if (trimmedContent.length > MAX_MESSAGE_LENGTH) {
        return new Response(
          'Message content exceeds maximum length',
          { status: 400 }
        );
      }

      totalContentLength += trimmedContent.length;

      if (totalContentLength > MAX_TOTAL_CONTENT_LENGTH) {
        return new Response(
          'Total message content exceeds maximum allowed size',
          { status: 400 }
        );
      }

      validatedMessages.push({
        role: role as 'user' | 'assistant',
        content: trimmedContent,
      });
    }

    // 3. Authenticate via Supabase
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return new Response('Unauthorized', { status: 401 });
    }

    // 4. Extract latest user message for deterministic context selection
    const lastUserMsg = [...validatedMessages].reverse().find(m => m.role === 'user');
    const latestUserContent = lastUserMsg?.content || '';

    // 5. Build context with deterministic selection
    const auraContext = await buildAuraContext(latestUserContent);

    let finalSystemPrompt = AURA_SYSTEM_PROMPT;

    if (auraContext) {
      // Determine task hint for logging
      let taskHint = 'general';
      if (auraContext.evidence.styleDNAUsed && auraContext.evidence.wardrobeUsed) {
        taskHint = 'style_dna_and_wardrobe';
      } else if (auraContext.evidence.styleDNAUsed) {
        taskHint = 'style_dna_guidance';
      } else if (auraContext.evidence.wardrobeUsed) {
        taskHint = 'wardrobe_outfit';
      } else if (auraContext.evidence.wardrobeAvailable && auraContext.evidence.wardrobeItemCount === 0) {
        taskHint = 'wardrobe_empty';
      }

      logContextSafely(auraContext.evidence, taskHint);

      finalSystemPrompt += buildContextPromptSection(auraContext);
    }

    // 6. Resolve tools
    const enableTools = process.env.AURA_ENABLE_TOOLS !== 'false';
    const tools = enableTools ? auraTools : undefined;

    // 7. Generate response via multi-provider router
    const result = await generateAuraResponse({
      messages: validatedMessages,
      systemPrompt: finalSystemPrompt,
      tools,
    });

    // 8. Return response with evidence metadata
    const evidenceBasis = auraContext?.evidence.contextBasis || 'general';

    return new Response(result.text, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Aura-Provider': result.providerId,
        'X-Aura-Model': result.modelId,
        'X-Aura-Context-Basis': evidenceBasis,
      },
    });
  } catch (error: unknown) {
    // No configured providers
    if (error instanceof AuraNoProvidersConfiguredError) {
      return new Response('Aura AI providers are not configured.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    // All providers failed
    if (error instanceof AuraAllProvidersFailedError) {
      return new Response('Aura is temporarily unavailable. Please try again.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    // Unexpected server error (no provider details exposed)
    console.error('Aura chat route unexpected error:', error instanceof Error ? error.message : 'Unknown error');
    return new Response('Internal Server Error', { status: 500 });
  }
}
