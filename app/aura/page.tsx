import AuraShell from '@/components/aura/AuraShell'

export const metadata = {
  title: 'Aura Hub — FITORA',
  description: 'Your private fashion intelligence workspace. Powered by Aura.',
}

/**
 * /aura — Aura Hub V1
 * Minimal page entry that renders the AuraShell client component.
 */
export default function AuraPage() {
  return <AuraShell />
}
