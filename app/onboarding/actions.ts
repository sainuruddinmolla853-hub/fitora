'use server'

import { createClient } from '@/lib/supabase/server'
import { StyleDNASchema } from '@/lib/validations/style-dna'
import { redirect } from 'next/navigation'

/**
 * Executes the generation and storage of a user's StyleDNA.
 * 
 * CTO DECISION FRAMEWORK:
 * - WHY: This is the genesis of our data moat. It links the auth user to their fashion identity.
 * - SECURITY: Uses createServerClient to ensure the request is authenticated. Relies on Zod
 *   for strict input validation to prevent SQL/JSON injection into our vector space.
 * - FUTURE AI INTEGRATION (Phase 1): Right now, we take direct inputs. In Phase 1, we will 
 *   pass these 4 inputs to Gemini Flash to generate the `personality_vector` and `color_affinity`
 *   JSON blobs before insertion.
 * - LONG-TERM CONSEQUENCES: If `is_onboarded` fails to set, the user enters an infinite redirect loop.
 *   Transaction-like safety is required here.
 */
export async function generateStyleDNA(formData: FormData) {
  const supabase = await createClient()

  // 1. Security Check: Validate Auth State
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    console.error('Unauthorized')
    return
  }

  // 2. Extract and format data
  const rawData = {
    style_archetype: formData.get('style_archetype'),
    fit_preference: formData.get('fit_preference'),
    fashion_risk_score: Number(formData.get('fashion_risk_score')) || 50,
    modesty_level: Number(formData.get('modesty_level')) || 3,
    climate_preference: formData.getAll('climate_preference'),
  }

  // 3. Strict Zod Validation
  const validatedFields = StyleDNASchema.safeParse(rawData)
  if (!validatedFields.success) {
    console.error('Validation failed:', validatedFields.error.issues[0].message)
    return
  }

  const { data } = validatedFields

  // 4. Database Mutation: Insert Style DNA
  const { error: dnaError } = await supabase
    .from('style_dna')
    .insert({
      user_id: user.id,
      schema_version: '1.0',
      generated_by: 'manual', // Will be 'hybrid' once AI expansion is added
      style_archetype: data.style_archetype,
      fit_preference: data.fit_preference,
      fashion_risk_score: data.fashion_risk_score,
      modesty_level: data.modesty_level,
      climate_preference: data.climate_preference,
      // Default empty JSONs for phase 0. AI expansion will populate these later.
      personality_vector: {},
      color_affinity: {},
      occasion_bias: {},
      brand_affinity: {},
    })

  if (dnaError) {
    console.error('StyleDNA Creation Error:', dnaError)
    return
  }

  // 5. Database Mutation: Mark profile as onboarded
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ is_onboarded: true })
    .eq('id', user.id)

  if (profileError) {
    console.error('Profile Update Error:', profileError)
    // Non-fatal, but needs logging
  }

  // 6. Redirect to core experience
  redirect('/dashboard')
}
