'use server'

import { createClient } from '@/lib/supabase/server'
import { StyleDNASchema } from '@/lib/validations/style-dna'

/**
 * Executes the generation and storage of a user's StyleDNA.
 *
 * CTO DECISION FRAMEWORK:
 * - WHY: This is the genesis of our data moat. It links the auth user to their fashion identity.
 * - SECURITY: Uses createServerClient to ensure the request is authenticated.
 * - VALIDATION: Uses Zod to prevent malformed data from entering the style intelligence layer.
 */
export async function generateStyleDNA(formData: FormData) {
  const supabase = await createClient()

  // 1. Security Check: Validate Auth State
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    console.error('Unauthorized Access Attempt')
    return { error: 'Session expired. Please log in again.' }
  }

  // 2. Safe number parser
  // Important: preserves 0 instead of replacing it with the fallback.
  const parseNumber = (value: FormDataEntryValue | null, fallback: number) => {
    if (value === null || value === '') return fallback

    const parsed = Number(value)
    return Number.isNaN(parsed) ? fallback : parsed
  }

  // 3. Extract and format form data
  const rawData = {
    height: formData.get('height'),
    weight: formData.get('weight'),
    body_shape: formData.get('body_shape'),
    skin_tone: formData.get('skin_tone'),
    lifestyle: formData.get('lifestyle'),
    budget: formData.get('budget'),
    personality: formData.get('personality'),
    confidence_level: parseNumber(formData.get('confidence_level'), 50),
    fashion_goals: formData.getAll('fashion_goals'),
    style_archetype: formData.get('style_archetype'),
    fit_preference: formData.get('fit_preference'),
    fashion_risk_score: parseNumber(formData.get('fashion_risk_score'), 50),
    modesty_level: parseNumber(formData.get('modesty_level'), 3),
    climate_preference: formData.getAll('climate_preference'),
  }

  // 4. Strict Zod validation
  const validatedFields = StyleDNASchema.safeParse(rawData)

  if (!validatedFields.success) {
    console.error('Validation failed:', validatedFields.error.flatten())

    return {
      error:
        validatedFields.error.issues[0]?.message ??
        'Invalid selection. Please ensure all fields are completed.',
    }
  }

  const { data } = validatedFields

  // 5. Database mutation through Supabase RPC
  const { error: dnaError } = await supabase.rpc('generate_style_dna', {
    p_user_id: user.id,
    p_height: data.height,
    p_weight: data.weight,
    p_body_shape: data.body_shape,
    p_skin_tone: data.skin_tone,
    p_lifestyle: data.lifestyle,
    p_budget: data.budget,
    p_personality: data.personality,
    p_confidence_level: data.confidence_level,
    p_fashion_goals: data.fashion_goals,
    p_style_archetype: data.style_archetype,
    p_fashion_risk_score: data.fashion_risk_score,
    p_modesty_level: data.modesty_level,
    p_climate_preference: data.climate_preference,

    // Baseline scores for AURA V1
    p_visual_dna_score: 50,
    p_confidence_dna_score: data.confidence_level,
    p_wardrobe_dna_score: 0,
    p_consistency_dna_score: 50,
    p_growth_potential_score: 50,
    p_master_dna_score: 50,
    p_fit_preference: data.fit_preference,
  })

  // 6. Detailed error logging
  if (dnaError) {
    console.error('--- SUPABASE RPC ERROR: generate_style_dna ---')
    console.error('Code:', dnaError.code)
    console.error('Message:', dnaError.message)
    console.error('Details:', dnaError.details)
    console.error('Hint:', dnaError.hint)
    console.error('Context:', { userId: user.id, data })
    console.error('----------------------------------------------')

    return { error: `Synthesis failed: ${dnaError.message}` }
  }

  // 7. Signal success. Client handles navigation via router.push('/wardrobe').
  return { success: true }
}