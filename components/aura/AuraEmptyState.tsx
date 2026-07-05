'use client'

import { motion } from 'framer-motion'
import type { AuraMode } from '@/lib/aura/types'
import AuraSuggestedPrompts from './AuraSuggestedPrompts'

interface AuraEmptyStateProps {
  mode: AuraMode
  onPromptSelect: (text: string) => void
  firstName: string
}

/**
 * Empty state shown before any messages in the Aura chat workspace.
 * Personalized greeting, editorial headline, and suggested prompts.
 * Mode selection lives in the sidebar — not duplicated here.
 */
export default function AuraEmptyState({
  mode,
  onPromptSelect,
  firstName,
}: AuraEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -10, filter: 'blur(6px)', transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex-1 flex flex-col justify-center max-w-[800px] mx-auto w-full py-8"
    >
      {/* Eyebrow — personalized welcome */}
      <p
        className="mb-3"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.72rem',
          fontWeight: 500,
          color: 'rgba(202, 138, 4, 0.6)',
          letterSpacing: '0.08em',
        }}
      >
        Welcome back, {firstName}
      </p>

      {/* Main headline */}
      <h1
        className="mb-3"
        style={{
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: 'clamp(2rem, 5vw, 2.8rem)',
          fontWeight: 400,
          lineHeight: 1.15,
          color: 'rgba(255, 255, 255, 0.9)',
          letterSpacing: '-0.02em',
        }}
      >
        What should we refine today?
      </h1>

      {/* Subtext */}
      <p
        className="mb-8"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.85rem',
          fontWeight: 300,
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.45)',
          maxWidth: '32rem',
        }}
      >
        Plan an outfit, upgrade your wardrobe, or build your next style move with Aura.
      </p>

      {/* Suggested prompts — placed closer to composer */}
      <AuraSuggestedPrompts mode={mode} onSelect={onPromptSelect} />
    </motion.div>
  )
}
