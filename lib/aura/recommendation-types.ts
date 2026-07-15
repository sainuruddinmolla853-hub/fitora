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
    availableItems: Array<{
      id: string;
      name?: string;
      category?: string;
      color?: string;
      material?: string;
      style?: string;
      fit?: string;
      season?: string;
      occasion?: string[];
    }>;
  };
  evidence: AuraEvidence;
};
