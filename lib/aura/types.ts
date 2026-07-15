// ─────────────────────────────────────────────────────────────────────
// FITORA Aura Hub — Type Definitions
// ─────────────────────────────────────────────────────────────────────

/** Available Aura intelligence modes. */
export type AuraMode =
  | 'stylist'
  | 'wardrobe'
  | 'planner'
  | 'confidence'
  | 'camera'

/** Role of a message in an Aura conversation. */
export type AuraMessageRole = 'user' | 'assistant' | 'system'

/** A persisted Aura conversation (matches DB schema). */
export interface AuraConversation {
  id: string
  user_id: string
  title: string
  mode: AuraMode
  summary: string | null
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

/** A persisted Aura message (matches DB schema). */
export interface AuraStoredMessage {
  id: string
  conversation_id: string
  user_id: string
  role: AuraMessageRole
  content: string
  metadata: Record<string, unknown>
  created_at: string
}

/** Mode configuration for the UI. */
export interface AuraModeConfig {
  key: AuraMode
  label: string
  description: string
  available: boolean
}

/** A suggested prompt chip. */
export interface AuraSuggestedPrompt {
  text: string
  mode: AuraMode
}

/** An Aura capability card entry. */
export interface AuraCapability {
  label: string
  status: 'active' | 'coming-next'
}

/** Props passed from the server page to the AuraShell client component. */
export interface AuraShellProps {
  displayName: string
  firstName: string
}

/** Intent for a pending visual attachment. */
export type AuraAttachmentIntent =
  | 'wardrobe_item'
  | 'outfit_photo'
  | 'inspiration_image'

/** A pending attachment held in client state before upload. */
export interface AuraPendingAttachment {
  id: string
  intent: AuraAttachmentIntent
  file: File
  fileName: string
  mimeType: string
  sizeBytes: number
  lastModified: number
  previewUrl: string
  status: 'selected' | 'uploading' | 'uploaded' | 'failed'
  error?: string
}
