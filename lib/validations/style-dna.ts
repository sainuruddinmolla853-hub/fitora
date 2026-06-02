import { z } from 'zod'

/**
 * Strict schema validation for the StyleDNA Onboarding flow.
 * 
 * WHY: We must never trust client input. The StyleDNA is our core data moat.
 *      Corrupted or malicious data here breaks the AI routing and vector embeddings.
 * SCALABILITY: By enforcing enums, we guarantee consistent data clustering for ML models later.
 */
export const StyleDNASchema = z.object({
  style_archetype: z.enum([
    'minimalist', 'edgy', 'classic', 'bohemian', 'preppy', 'streetwear', 'formal', 'eclectic'
  ], { message: "Please select a style archetype." }),
  
  fit_preference: z.enum([
    'slim', 'regular', 'oversized', 'tailored', 'relaxed'
  ], { message: "Please select a fit preference." }),
  
  fashion_risk_score: z.number()
    .min(0, "Score must be at least 0")
    .max(100, "Score cannot exceed 100")
    .default(50),
    
  modesty_level: z.number()
    .min(1, "Level must be at least 1")
    .max(5, "Level cannot exceed 5")
    .default(3),
    
  climate_preference: z.array(z.enum(['warm', 'humid', 'temperate', 'cold']))
    .min(1, "Please select at least one climate condition.")
})

export type StyleDNAInput = z.infer<typeof StyleDNASchema>
