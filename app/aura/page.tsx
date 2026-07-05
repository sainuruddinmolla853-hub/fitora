import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AuraShell from '@/components/aura/AuraShell'

export const metadata = {
  title: 'Aura Hub — FITORA',
  description: 'Your private fashion intelligence workspace. Powered by Aura.',
}

/**
 * Extracts a display name from the authenticated Supabase user.
 * Priority: user_metadata.full_name → user_metadata.name → email prefix → "there"
 */
function getDisplayName(user: { email?: string; user_metadata?: Record<string, unknown> }): string {
  const meta = user.user_metadata
  if (meta) {
    if (typeof meta.full_name === 'string' && meta.full_name.trim()) {
      return meta.full_name.trim()
    }
    if (typeof meta.name === 'string' && meta.name.trim()) {
      return meta.name.trim()
    }
  }
  if (user.email) {
    const prefix = user.email.split('@')[0]
    if (prefix) return prefix
  }
  return 'there'
}

/** Extracts the first name from a display name string. */
function getFirstName(displayName: string): string {
  if (displayName === 'there') return 'there'
  return displayName.split(' ')[0]
}

/**
 * /aura — Aura Hub V1.1
 * Server component that resolves the authenticated user's name
 * and passes it as a serializable prop to the AuraShell client component.
 */
export default async function AuraPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const displayName = getDisplayName(user)
  const firstName = getFirstName(displayName)

  return <AuraShell displayName={displayName} firstName={firstName} />
}
