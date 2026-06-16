import { z } from 'zod'

/**
 * Strict schema validation for the StyleDNA Onboarding flow.
 * 
 * WHY: We must never trust client input. The StyleDNA is our core data moat.
 *      Corrupted or malicious data here breaks the AI routing and vector embeddings.
 * SCALABILITY: By enforcing enums, we guarantee consistent data clustering for ML models later.
 */
export const StyleDNASchema = z.object({
  // Physical
  height: z.enum(['short', 'average', 'tall']),
  weight: z.enum(['underweight', 'balanced', 'heavy']),
  body_shape: z.string(), // We'll validate specific shapes in the UI
  skin_tone: z.enum(['cool', 'warm', 'neutral']),

  // Lifestyle & Economic
  lifestyle: z.string(),
  budget: z.enum(['low', 'medium', 'premium', 'luxury']),

  // Psychological
  personality: z.enum(['introvert', 'extrovert', 'ambivert']),
  confidence_level: z.number().min(0).max(100),
  fashion_goals: z.array(z.string()).min(1, "Please select at least one goal."),

  // Style Preferences
  style_archetype: z.string(),
  fit_preference: z.enum(['slim', 'regular', 'oversized', 'tailored', 'relaxed']),
  fashion_risk_score: z.number().min(0).max(100).default(50),
  modesty_level: z.number().min(1).max(5).default(3),
  
  climate_preference: z.array(z.enum(['warm', 'humid', 'temperate', 'cold']))
    .min(1, "Please select at least one climate condition.")
})

export type StyleDNAInput = z.infer<typeof StyleDNASchema>
