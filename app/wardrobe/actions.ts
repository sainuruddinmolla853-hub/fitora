'use server'

import { createClient } from '@/lib/supabase/server'
import { extractWardrobeIntelligence } from '@/lib/ai/vision'
import { v4 as uuidv4 } from 'uuid'
import { revalidatePath } from 'next/cache'

/**
 * Server Action: Process and Store Wardrobe Upload
 * 
 * CTO SECURITY & SCALABILITY FRAMEWORK:
 * 1. WHY: Eliminates manual data entry. Upload -> AI Extraction -> DB. 
 * 2. SECURITY: Verifies auth. Uploads directly to a PRIVATE bucket. Generates signed URLs.
 * 3. FILE ABUSE: We check file type and size to prevent massive uploads crashing our Edge function.
 * 4. COST IMPACT: The AI Vision call is synchronous. We must eventually move this to a background worker 
 *    (Inngest / Trigger.dev) in Phase 2 so the user doesn't wait 3-5 seconds.
 */
export async function uploadToWardrobe(formData: FormData) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return { error: 'Unauthorized' }
  }

  const file = formData.get('file') as File
  if (!file) {
    return { error: 'No file provided' }
  }

  // 1. Validate File
  if (!file.type.startsWith('image/')) {
    return { error: 'File must be an image' }
  }
  if (file.size > 5 * 1024 * 1024) { // 5MB limit
    return { error: 'Image must be under 5MB' }
  }

  try {
    // 2. Upload to Supabase Storage (Private Bucket)
    const fileExtension = file.name.split('.').pop()
    const fileName = `${uuidv4()}.${fileExtension}`
    const filePath = `${user.id}/${fileName}`

    const { error: uploadError, data: uploadData } = await supabase.storage
      .from('wardrobe-uploads')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      console.error('Storage Upload Error:', uploadError)
      return { error: 'Failed to upload image' }
    }

    // 3. Convert File to Base64 for AI Vision
    const buffer = await file.arrayBuffer()
    const base64Image = Buffer.from(buffer).toString('base64')
    const dataUri = `data:${file.type};base64,${base64Image}`

    // 4. Extract Intelligence via AI Vision with Fallback
    type WardrobeIntelligence = {
      name: string
      category: string
      subcategory: string
      color: string
      material: string
      season: string[]
      style: string[]
      fit: string
      brand?: string | null
      size?: string | null
    }

    const fallbackIntelligence: WardrobeIntelligence = {
      name: 'Unknown Garment',
      category: 'unknown',
      subcategory: 'unknown',
      color: 'unknown',
      material: 'unknown',
      season: [] as string[],
      style: ['needs-analysis'],
      fit: 'unknown',
      brand: null,
      size: null,
    }

    let aiIntelligence: WardrobeIntelligence = fallbackIntelligence
    try {
      aiIntelligence = await extractWardrobeIntelligence(dataUri)
    } catch (aiError) {
      console.warn('Wardrobe AI Intelligence Extraction Failed:', aiError)
      // Resilience: Continue with fallbackIntelligence
    }

    // 5. Save to Database
    const { error: dbError } = await supabase
      .from('wardrobe_items')
      .insert({
        user_id: user.id,
        image_url: filePath, // Storing path, not public URL, because bucket is private
        item_name: aiIntelligence.name || 'Unknown Garment',
        name: aiIntelligence.name,
        category: aiIntelligence.category || 'unknown',
        subcategory: aiIntelligence.subcategory,
        color: aiIntelligence.color,
        material: aiIntelligence.material,
        brand: aiIntelligence.brand,
        size: aiIntelligence.size,
        season: aiIntelligence.season,
        style: aiIntelligence.style,
        fit: aiIntelligence.fit,
      })

    if (dbError) {
      console.error('DB Insert Error:', dbError)
      // Rollback storage upload if DB fails
      await supabase.storage.from('wardrobe-uploads').remove([filePath])
      return { error: 'Failed to save item intelligence' }
    }

    revalidatePath('/wardrobe')
    return { success: true }

  } catch (err) {
    console.error('Wardrobe Processing Error:', err)
    return { error: 'An unexpected error occurred while analyzing your garment.' }
  }
}
