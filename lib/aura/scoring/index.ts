/**
 * FITORA Fashion Scoring Engine V1
 *
 * Provides deterministic, heuristic-based scoring for outfits based on
 * general style logic and available user evidence.
 *
 * These are estimated recommendation scores, not absolute truths.
 */

export interface OutfitComponents {
  colors: string[];
  formality: 'casual' | 'smart-casual' | 'business' | 'formal';
  isOwned: boolean; // whether mostly built from wardrobe
}

export interface UserConstraints {
  riskTolerance: number; // 0-100
  occasionFormality?: 'casual' | 'smart-casual' | 'business' | 'formal';
}

function calculateColorScore(colors: string[]): number {
  if (colors.length === 0) return 85;
  const neutrals = ['black', 'white', 'grey', 'gray', 'navy', 'cream', 'charcoal', 'beige', 'brown'];
  const neutralCount = colors.filter(c => neutrals.some(n => c.toLowerCase().includes(n))).length;

  // Rule: High neutrals = safe, reliable score.
  if (neutralCount === colors.length) return 92;
  // Rule: 1-2 accent colors with neutrals is ideal.
  if (neutralCount > 0 && colors.length - neutralCount <= 2) return 95;
  // Rule: Too many clashing colors lowers score.
  if (colors.length > 4) return 78;

  return 85;
}

function calculateOccasionScore(outfitFormality: string, targetFormality?: string): number {
  if (!targetFormality) return 88; // Versatile default
  if (outfitFormality === targetFormality) return 96;

  // Adjacent formalities (e.g. casual vs smart-casual) are okay but not perfect
  const levels = ['casual', 'smart-casual', 'business', 'formal'];
  const diff = Math.abs(levels.indexOf(outfitFormality) - levels.indexOf(targetFormality));

  if (diff === 1) return 82;
  if (diff >= 2) return 65;

  return 85;
}

function calculateConfidenceScore(riskTolerance: number, outfitBoldness: number): number {
  // Boldness mismatch lowers confidence score
  const diff = Math.abs(riskTolerance - outfitBoldness);
  return Math.max(60, 95 - diff * 0.5);
}

/**
 * Deterministically generates estimated scores for an outfit recommendation.
 */
export function generateEstimatedScores(
  outfit: OutfitComponents,
  constraints: UserConstraints
) {
  const color = calculateColorScore(outfit.colors);
  const occasion = calculateOccasionScore(outfit.formality, constraints.occasionFormality);

  // For V1, outfit boldness is heuristically derived from non-neutral colors
  const nonNeutralCount = outfit.colors.length - outfit.colors.filter(c =>
    ['black', 'white', 'grey', 'gray', 'navy', 'cream', 'charcoal', 'beige', 'brown'].some(n => c.toLowerCase().includes(n))
  ).length;
  const outfitBoldness = nonNeutralCount * 25; // 0, 25, 50, etc.

  const confidence = calculateConfidenceScore(constraints.riskTolerance || 50, outfitBoldness);

  const wardrobeReuse = outfit.isOwned ? 98 : 70;

  const overall = Math.round((color * 1.2 + occasion * 1.5 + confidence * 1.0 + wardrobeReuse * 0.8) / 4.5);

  return {
    overall,
    color,
    occasion,
    confidence,
    wardrobeReuse,
    silhouette: 88, // Default strong silhouette for AI recommendations
    climate: 85, // Default safe climate score
  };
}
