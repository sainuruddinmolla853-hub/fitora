export interface StyleDNAInputs {
  body_shape: string
  skin_tone: string
  lifestyle: string
  budget: 'low' | 'medium' | 'premium' | 'luxury'
  personality: 'introvert' | 'extrovert' | 'ambivert'
  confidence_level: number // 0-100
  fashion_goals: string[]
  style_archetype: string
  fit_preference: 'slim' | 'regular' | 'oversized' | 'tailored' | 'relaxed'
  fashion_risk_score: number // 0-100
  climate_preference: string[]
  modesty_level: number // 1-5
}

export interface StyleDNAScores {
  visual_dna_score: number
  confidence_dna_score: number
  wardrobe_dna_score: number
  consistency_dna_score: number
  growth_potential_score: number
  master_dna_score: number
}

// Dictionaries for heuristic mapping (V1 Baseline Vectors)
const BUDGET_MULTIPLIER = { low: 40, medium: 60, premium: 80, luxury: 95 }
const PERSONALITY_MODIFIER = { introvert: 0.9, ambivert: 1.0, extrovert: 1.1 }
const FIT_INTENTIONALITY = { tailored: 90, oversized: 85, slim: 70, relaxed: 60, regular: 50 }

// Normalizes any string archetype to a baseline visual score (fallback to 65)
const ARCHETYPE_BASE: Record<string, number> = {
  minimalist: 80,
  avant_garde: 95,
  classic: 75,
  streetwear: 85,
  bohemian: 70,
}

export function calculateStyleDNAScores(data: StyleDNAInputs): StyleDNAScores {
  // Utility: Clamp value between 0 and 100
  const clamp = (val: number) => Math.min(100, Math.max(0, Math.round(val)))

  // 1. Visual DNA: Intentionality + Archetype Base + Risk
  const archetypeKey = data.style_archetype.toLowerCase().replace(/-/g, '_')
  const archetypeScore = ARCHETYPE_BASE[archetypeKey] || 65
  const fitScore = FIT_INTENTIONALITY[data.fit_preference] || 50
  const rawVisual = archetypeScore * 0.4 + fitScore * 0.4 + data.fashion_risk_score * 0.2
  const visual_dna_score = clamp(rawVisual)

  // 2. Confidence DNA: Base Confidence * Personality Modifier
  const pMod = PERSONALITY_MODIFIER[data.personality] || 1.0
  // If highly modest, it acts as a confidence stabilizer (+5 points per level above 3)
  const modestyStabilizer = (data.modesty_level - 3) * 5
  const rawConfidence = data.confidence_level * pMod + modestyStabilizer
  const confidence_dna_score = clamp(rawConfidence)

  // 3. Wardrobe DNA: Predictive baseline based on budget and climate adaptability
  const budgetBase = BUDGET_MULTIPLIER[data.budget] || 50
  const climateVersatility = data.climate_preference.length * 5 // +5 for each climate they dress for
  const rawWardrobe = budgetBase + climateVersatility
  const wardrobe_dna_score = clamp(rawWardrobe)

  // 4. Consistency DNA: High Risk = Low Consistency. Modesty enforces discipline.
  // Formula: Base 100 - (Risk * 0.6) + (Modesty * 4)
  const rawConsistency = 100 - data.fashion_risk_score * 0.6 + data.modesty_level * 4
  const consistency_dna_score = clamp(rawConsistency)

  // 5. Growth Potential: Delta of Confidence + Goal Volume + Risk Tolerance
  const confidenceDelta = 100 - confidence_dna_score
  const goalHunger = data.fashion_goals.length * 8 // Each goal adds 8% growth hunger
  const riskAppetite = data.fashion_risk_score * 0.3 // Willingness to change
  const rawGrowth = confidenceDelta * 0.5 + goalHunger + riskAppetite
  const growth_potential_score = clamp(rawGrowth)

  // 6. Master DNA Score: The weighted fusion
  const master_dna_score = clamp(
    visual_dna_score * 0.25 +
      confidence_dna_score * 0.2 +
      wardrobe_dna_score * 0.15 +
      consistency_dna_score * 0.15 +
      growth_potential_score * 0.25
  )

  return {
    visual_dna_score,
    confidence_dna_score,
    wardrobe_dna_score,
    consistency_dna_score,
    growth_potential_score,
    master_dna_score,
  }
}