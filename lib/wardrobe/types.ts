import type {
  WARDROBE_CATEGORIES,
  WARDROBE_FITS,
  WARDROBE_SOURCES,
  WARDROBE_STATUSES,
  WARDROBE_VERIFICATION_STATUSES,
} from './constants'

export type WardrobeItemCategory = (typeof WARDROBE_CATEGORIES)[number]
export type WardrobeItemFit = (typeof WARDROBE_FITS)[number]
export type WardrobeItemStatus = (typeof WARDROBE_STATUSES)[number]
export type WardrobeItemSource = (typeof WARDROBE_SOURCES)[number]
export type WardrobeVerificationStatus = (typeof WARDROBE_VERIFICATION_STATUSES)[number]

export type WardrobeItem = {
  id: string
  userId: string
  name: string
  category: WardrobeItemCategory
  primaryColor: string
  secondaryColors: string[]
  fit: WardrobeItemFit | null
  seasons: string[]
  occasions: string[]
  imagePath: string | null
  imageUrl: string | null
  status: WardrobeItemStatus
  source: WardrobeItemSource
  verificationStatus: WardrobeVerificationStatus
  notes: string | null
  readyForAura: boolean
  createdAt: string
  updatedAt: string
}

export type CreateWardrobeItemInput = {
  name: string
  category: WardrobeItemCategory
  primaryColor: string
  secondaryColors: string[]
  fit: WardrobeItemFit | null
  seasons: string[]
  occasions: string[]
  status: WardrobeItemStatus
  notes: string | null
}

export type WardrobeActionState = {
  ok: boolean
  item?: WardrobeItem
  fieldErrors?: Record<string, string>
  formError?: string
  imageUploadWarning?: string
}

export type AuraWardrobeContextItem = {
  id: string
  name: string
  category: WardrobeItemCategory
  primaryColor: string
  fit: WardrobeItemFit | null
  seasons: string[]
  occasions: string[]
  status: Exclude<WardrobeItemStatus, 'archived'>
}
