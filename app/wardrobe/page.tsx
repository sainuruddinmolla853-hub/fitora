import { redirect } from 'next/navigation'
import AppNav from '@/components/layout/AppNav'
import WardrobeWorkspace from '@/components/wardrobe/WardrobeWorkspace'
import { createClient } from '@/lib/supabase/server'
import { listWardrobeItemsForCurrentUser } from '@/lib/wardrobe/service'
import type { WardrobeItem } from '@/lib/wardrobe/types'

export default async function WardrobePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_onboarded')
    .eq('id', user.id)
    .single()

  if (!profile?.is_onboarded) {
    redirect('/onboarding')
  }

  let initialItems: WardrobeItem[] = []
  let loadError = false

  try {
    initialItems = await listWardrobeItemsForCurrentUser()
  } catch {
    loadError = true
  }

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--fitora-black)' }}>
      <AppNav />
      <div className="ambient-bg" />
      <div className="luxury-noise" />

      <main className="section-shell relative z-10 pb-20 pt-10 md:pt-14">
        <WardrobeWorkspace initialItems={initialItems} loadError={loadError} />
      </main>
    </div>
  )
}
