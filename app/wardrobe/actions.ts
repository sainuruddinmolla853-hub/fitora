'use server'

import { revalidatePath } from 'next/cache'
import {
  createWardrobeItemForCurrentUser,
  uploadWardrobeImageForCurrentUser,
} from '@/lib/wardrobe/service'
import type { WardrobeActionState } from '@/lib/wardrobe/types'
import {
  flattenZodFieldErrors,
  parseWardrobeFormData,
  validateWardrobeImage,
} from '@/lib/wardrobe/validation'

export async function createWardrobeItem(formData: FormData): Promise<WardrobeActionState> {
  const parsed = parseWardrobeFormData(formData)
  const rawImage = formData.get('image')
  const image = rawImage instanceof File && rawImage.size > 0 ? rawImage : null
  const imageError = validateWardrobeImage(image)

  if (!parsed.success || imageError) {
    return {
      ok: false,
      fieldErrors: {
        ...(parsed.success ? {} : flattenZodFieldErrors(parsed.error)),
        ...(imageError ? { image: imageError } : {}),
      },
    }
  }

  try {
    const { item, userId } = await createWardrobeItemForCurrentUser(parsed.data)

    if (!image) {
      revalidatePath('/wardrobe')
      return { ok: true, item }
    }

    try {
      const itemWithImage = await uploadWardrobeImageForCurrentUser({
        itemId: item.id,
        file: image,
      })
      revalidatePath('/wardrobe')
      return { ok: true, item: itemWithImage }
    } catch {
      revalidatePath('/wardrobe')
      return {
        ok: true,
        item,
        imageUploadWarning:
          'Saved the item, but the image could not be uploaded. You can keep the item without a photo for now.',
      }
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown'
    if (message === 'unauthorized') {
      return { ok: false, formError: 'Please sign in again to save wardrobe items.' }
    }
    return { ok: false, formError: 'Could not save this item. Please try again.' }
  }
}
