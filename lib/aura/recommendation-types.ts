export type AuraTaskType =
  | 'quick_style_question'
  | 'standard_outfit_recommendation'
  | 'wardrobe_outfit'
  | 'style_dna_analysis'
  | 'occasion_styling'
  | 'shopping_strategy'
  | 'deep_wardrobe_plan'
  | 'visual_style_analysis'
  | 'confidence_guidance'
  | 'general_conversation';

/**
 * Strict evidence structure for Aura context.
 * Only fields listed in verifiedFields may be referenced as user facts.
 */
export type AuraEvidence = {
  styleDNAAvailable: boolean;
  styleDNAUsed: boolean;
  wardrobeAvailable: boolean;
  wardrobeUsed: boolean;
  verifiedFields: string[];
  wardrobeItemCount: number;
  verifiedOwnedItemCount?: number;
  laundryItemCount?: number;
  contextBasis:
    | 'general'
    | 'style_dna'
    | 'wardrobe'
    | 'style_dna_and_wardrobe';
};

export type AuraUserContext = {
  profile: {
    displayName?: string;
  };
  styleDNA?: {
    height?: string;
    weight?: string;
    bodyShape?: string;
    skinTone?: string;
    lifestyle?: string;
    budget?: string;
    personality?: string;
    confidenceLevel?: number;
    fashionGoals?: string[];
    styleArchetype?: string;
    fitPreference?: string;
    fashionRiskScore?: number;
    modestyLevel?: string;
    climatePreference?: string[];
  };
  wardrobeSummary?: {
    itemCount: number;
    categories: Record<string, number>;
    dominantColors: string[];
    laundryOnly?: boolean;
    availableItems: Array<{
      id: string;
      name: string;
      category: string;
      primaryColor: string;
      fit: string | null;
      seasons: string[];
      occasions: string[];
      status: 'available' | 'laundry';
    }>;
  };
  evidence: AuraEvidence;
};
