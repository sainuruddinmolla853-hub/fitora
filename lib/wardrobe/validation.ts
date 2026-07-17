import { z } from 'zod'
import {
  WARDROBE_CATEGORIES,
  WARDROBE_COLORS,
  WARDROBE_FITS,
  WARDROBE_IMAGE_MAX_BYTES,
  WARDROBE_IMAGE_MIME_TYPES,
  WARDROBE_OCCASIONS,
  WARDROBE_SEASONS,
  WARDROBE_STATUSES,
} from './constants'

const trimmedString = z.string().trim()

export const wardrobeItemSchema = z.object({
  name: trimmedString
    .min(2, 'Name this item.')
    .max(80, 'Keep the name under 80 characters.'),
  category: z.enum(WARDROBE_CATEGORIES, { error: 'Choose a category.' }),
  primaryColor: z.enum(WARDROBE_COLORS, { error: 'Choose a primary colour.' }),
  secondaryColors: z
    .array(z.enum(WARDROBE_COLORS))
    .max(4, 'Choose up to 4 secondary colours.')
    .default([]),
  fit: z.enum(WARDROBE_FITS).nullable().default(null),
  seasons: z
    .array(z.enum(WARDROBE_SEASONS))
    .max(4, 'Choose up to 4 seasons.')
    .default([]),
  occasions: z
    .array(z.enum(WARDROBE_OCCASIONS))
    .max(6, 'Choose up to 6 occasions.')
    .default([]),
  status: z.enum(WARDROBE_STATUSES).default('available'),
  notes: trimmedString.max(500, 'Keep notes under 500 characters.').nullable().default(null),
}).strict()

export function uniqueValues<T>(values: T[]): T[] {
  return Array.from(new Set(values))
}

export function parseMultiValue(formData: FormData, key: string): string[] {
  return uniqueValues(
    formData
      .getAll(key)
      .filter((value): value is string => typeof value === 'string')
      .map((value) => value.trim())
      .filter(Boolean)
  )
}

export function parseWardrobeFormData(formData: FormData) {
  const fit = formData.get('fit')
  const notes = formData.get('notes')

  return wardrobeItemSchema.safeParse({
    name: formData.get('name'),
    category: formData.get('category'),
    primaryColor: formData.get('primaryColor'),
    secondaryColors: parseMultiValue(formData, 'secondaryColors'),
    fit: typeof fit === 'string' && fit.trim() ? fit : null,
    seasons: parseMultiValue(formData, 'seasons'),
    occasions: parseMultiValue(formData, 'occasions'),
    status: formData.get('status') || 'available',
    notes: typeof notes === 'string' && notes.trim() ? notes : null,
  })
}

export function validateWardrobeImage(file: File | null): string | null {
  if (!file || file.size === 0) return null
  if (!WARDROBE_IMAGE_MIME_TYPES.includes(file.type as (typeof WARDROBE_IMAGE_MIME_TYPES)[number])) {
    return 'Use a JPG, PNG or WEBP image.'
  }
  if (file.size > WARDROBE_IMAGE_MAX_BYTES) {
    return 'Use an image under 10 MB.'
  }
  return null
}

export function flattenZodFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form')
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message
    }
  }
  return fieldErrors
}

export function isReadyForAura(input: {
  name: string | null
  category: string | null
  primaryColor: string | null
  verificationStatus: string | null
  status: string | null
}) {
  return Boolean(
    input.name?.trim() &&
      input.category?.trim() &&
      input.primaryColor?.trim() &&
      input.verificationStatus === 'user_confirmed' &&
      input.status === 'available'
  )
}
