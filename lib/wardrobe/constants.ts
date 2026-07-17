export const WARDROBE_IMAGE_BUCKET = 'wardrobe-uploads'

export const WARDROBE_IMAGE_MAX_BYTES = 10 * 1024 * 1024

export const WARDROBE_IMAGE_SIGNED_URL_SECONDS = 10 * 60

export const WARDROBE_CATEGORIES = [
  'top',
  'bottom',
  'outerwear',
  'footwear',
  'accessory',
  'traditional',
  'other',
] as const

export const WARDROBE_FITS = [
  'slim',
  'regular',
  'straight',
  'relaxed',
  'oversized',
] as const

export const WARDROBE_STATUSES = ['available', 'laundry', 'archived'] as const

export const WARDROBE_SOURCES = ['manual', 'aura_attachment', 'legacy'] as const

export const WARDROBE_VERIFICATION_STATUSES = ['user_confirmed', 'unverified'] as const

export const WARDROBE_COLORS = [
  'black',
  'white',
  'grey',
  'navy',
  'blue',
  'brown',
  'beige',
  'green',
  'red',
  'pink',
  'purple',
  'yellow',
  'orange',
  'cream',
  'gold',
  'silver',
  'multi',
] as const

export const WARDROBE_SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const

export const WARDROBE_OCCASIONS = [
  'casual',
  'work',
  'formal',
  'evening',
  'travel',
  'active',
  'festive',
  'date',
] as const

export const WARDROBE_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
