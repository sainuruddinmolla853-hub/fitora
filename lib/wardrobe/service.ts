import 'server-only'

import type { SupabaseClient } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'
import {
  WARDROBE_CATEGORIES,
  WARDROBE_IMAGE_BUCKET,
  WARDROBE_IMAGE_SIGNED_URL_SECONDS,
  WARDROBE_STATUSES,
} from './constants'
import type {
  AuraWardrobeContextItem,
  CreateWardrobeItemInput,
  WardrobeItem,
  WardrobeItemCategory,
  WardrobeItemFit,
  WardrobeItemStatus,
} from './types'
import { isReadyForAura } from './validation'

type WardrobeRow = {
  id: string
  user_id: string
  name: string | null
  category: string | null
  image_url: string | null
  color: string | null
  secondary_colors: string[] | null
  fit: string | null
  season: string[] | null
  occasions: string[] | null
  status: string | null
  source: string | null
  verification_status: string | null
  notes: string | null
  created_at: string | null
  updated_at: string | null
}

function coerceCategory(value: string | null): WardrobeItemCategory {
  return WARDROBE_CATEGORIES.includes(value as WardrobeItemCategory)
    ? (value as WardrobeItemCategory)
    : 'other'
}

function coerceStatus(value: string | null): WardrobeItemStatus {
  return WARDROBE_STATUSES.includes(value as WardrobeItemStatus)
    ? (value as WardrobeItemStatus)
    : 'available'
}

function normalizeStringArray(value: string[] | null): string[] {
  return Array.isArray(value) ? value.filter(Boolean) : []
}

async function signImageUrl(
  supabase: SupabaseClient,
  imagePath: string | null
): Promise<string | null> {
  if (!imagePath) return null
  const { data, error } = await supabase.storage
    .from(WARDROBE_IMAGE_BUCKET)
    .createSignedUrl(imagePath, WARDROBE_IMAGE_SIGNED_URL_SECONDS)

  if (error || !data?.signedUrl) return null
  return data.signedUrl
}

async function toWardrobeItem(supabase: SupabaseClient, row: WardrobeRow): Promise<WardrobeItem> {
  const status = coerceStatus(row.status)
  const primaryColor = row.color?.trim() || 'multi'
  const name = row.name?.trim() || 'Unnamed item'
  const category = coerceCategory(row.category)
  const verificationStatus = row.verification_status === 'user_confirmed'
    ? 'user_confirmed'
    : 'unverified'

  return {
    id: row.id,
    userId: row.user_id,
    name,
    category,
    primaryColor,
    secondaryColors: normalizeStringArray(row.secondary_colors),
    fit: row.fit ? (row.fit as WardrobeItemFit) : null,
    seasons: normalizeStringArray(row.season),
    occasions: normalizeStringArray(row.occasions),
    imagePath: row.image_url,
    imageUrl: await signImageUrl(supabase, row.image_url),
    status,
    source: row.source === 'aura_attachment' ? 'aura_attachment' : row.source === 'manual' ? 'manual' : 'legacy',
    verificationStatus,
    notes: row.notes,
    readyForAura: isReadyForAura({
      name: row.name,
      category: row.category,
      primaryColor: row.color,
      verificationStatus,
      status: row.status,
    }),
    createdAt: row.created_at ?? new Date().toISOString(),
    updatedAt: row.updated_at ?? row.created_at ?? new Date().toISOString(),
  }
}

export async function listWardrobeItemsForCurrentUser(limit = 150): Promise<WardrobeItem[]> {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('unauthorized')
  }

  const { data, error } = await supabase
    .from('wardrobe_items')
    .select('id,user_id,name,category,image_url,color,secondary_colors,fit,season,occasions,status,source,verification_status,notes,created_at,updated_at')
    .eq('user_id', user.id)
    .neq('status', 'archived')
    .order('updated_at', { ascending: false, nullsFirst: false })
    .limit(limit)

  if (error) throw new Error('wardrobe_list_failed')

  return Promise.all(((data ?? []) as WardrobeRow[]).map((row) => toWardrobeItem(supabase, row)))
}

export async function createWardrobeItemForCurrentUser(input: CreateWardrobeItemInput) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('unauthorized')
  }

  const id = crypto.randomUUID()
  const { data, error } = await supabase
    .from('wardrobe_items')
    .insert({
      id,
      user_id: user.id,
      name: input.name,
      category: input.category,
      image_url: null,
      color: input.primaryColor,
      secondary_colors: input.secondaryColors,
      fit: input.fit,
      season: input.seasons,
      occasions: input.occasions,
      status: input.status,
      source: 'manual',
      verification_status: 'user_confirmed',
      notes: input.notes,
    })
    .select('id,user_id,name,category,image_url,color,secondary_colors,fit,season,occasions,status,source,verification_status,notes,created_at,updated_at')
    .single()

  if (error || !data) throw new Error('wardrobe_create_failed')

  return {
    item: await toWardrobeItem(supabase, data as WardrobeRow),
    userId: user.id,
  }
}

export async function uploadWardrobeImageForCurrentUser(params: {
  itemId: string
  file: File
}) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('unauthorized')
  }

  if (params.file.type !== 'image/webp' || params.file.size <= 0 || params.file.size > 10485760) {
    throw new Error('wardrobe_image_invalid')
  }

  const { data: itemData, error: itemError } = await supabase
    .from('wardrobe_items')
    .select('id')
    .eq('id', params.itemId)
    .eq('user_id', user.id)
    .single()

  if (itemError || !itemData) {
    throw new Error('wardrobe_item_not_found')
  }

  const objectId = crypto.randomUUID()
  const imagePath = `${user.id}/${params.itemId}/${objectId}.webp`

  const { error: uploadError } = await supabase.storage
    .from(WARDROBE_IMAGE_BUCKET)
    .upload(imagePath, params.file, {
      cacheControl: '3600',
      contentType: 'image/webp',
      upsert: false,
    })

  if (uploadError) throw new Error('wardrobe_image_upload_failed')

  const { data, error: updateError } = await supabase
    .from('wardrobe_items')
    .update({ image_url: imagePath })
    .eq('id', params.itemId)
    .eq('user_id', user.id)
    .select('id,user_id,name,category,image_url,color,secondary_colors,fit,season,occasions,status,source,verification_status,notes,created_at,updated_at')
    .single()

  if (updateError || !data) {
    await supabase.storage.from(WARDROBE_IMAGE_BUCKET).remove([imagePath])
    throw new Error('wardrobe_image_attach_failed')
  }

  return toWardrobeItem(supabase, data as WardrobeRow)
}

export async function removeWardrobeImageForCurrentUser(itemId: string) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('unauthorized')
  }

  const { data: itemData, error: itemError } = await supabase
    .from('wardrobe_items')
    .select('image_url')
    .eq('id', itemId)
    .eq('user_id', user.id)
    .single()

  if (itemError || !itemData || !itemData.image_url) {
    return
  }

  const imagePath = itemData.image_url
  if (!imagePath.startsWith(`${user.id}/`)) {
    throw new Error('unauthorized')
  }

  const { error: updateError } = await supabase
    .from('wardrobe_items')
    .update({ image_url: null })
    .eq('id', itemId)
    .eq('user_id', user.id)

  if (updateError) throw new Error('wardrobe_image_detach_failed')

  const { error: deleteError } = await supabase.storage.from(WARDROBE_IMAGE_BUCKET).remove([imagePath])
  if (deleteError) {
    await supabase
      .from('wardrobe_items')
      .update({ image_url: imagePath })
      .eq('id', itemId)
      .eq('user_id', user.id)
    throw new Error('wardrobe_image_delete_failed')
  }
}

export async function listAuraWardrobeContextForCurrentUser(limit = 50): Promise<{
  availableItems: AuraWardrobeContextItem[]
  laundryItemCount: number
  verifiedOwnedItemCount: number
  laundryOnly: boolean
}> {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('unauthorized')
  }

  const { data, error } = await supabase
    .from('wardrobe_items')
    .select('id,name,category,color,fit,season,occasions,status,verification_status')
    .eq('user_id', user.id)
    .eq('verification_status', 'user_confirmed')
    .neq('status', 'archived')
    .order('updated_at', { ascending: false, nullsFirst: false })
    .limit(limit)

  if (error) throw new Error('wardrobe_context_failed')

  const rows = (data ?? []) as Array<{
    id: string
    name: string | null
    category: string | null
    color: string | null
    fit: string | null
    season: string[] | null
    occasions: string[] | null
    status: string | null
    verification_status: string | null
  }>

  const availableItems = rows
    .filter((row) => isReadyForAura({
      name: row.name,
      category: row.category,
      primaryColor: row.color,
      verificationStatus: row.verification_status,
      status: row.status,
    }))
    .map((row) => ({
      id: row.id,
      name: row.name?.trim() || 'Unnamed item',
      category: coerceCategory(row.category),
      primaryColor: row.color?.trim() || 'multi',
      fit: row.fit ? (row.fit as WardrobeItemFit) : null,
      seasons: normalizeStringArray(row.season),
      occasions: normalizeStringArray(row.occasions),
      status: 'available' as const,
    }))

  const laundryItemCount = rows.filter((row) => coerceStatus(row.status) === 'laundry').length

  return {
    availableItems,
    laundryItemCount,
    verifiedOwnedItemCount: rows.length,
    laundryOnly: rows.length > 0 && availableItems.length === 0 && laundryItemCount > 0,
  }
}
