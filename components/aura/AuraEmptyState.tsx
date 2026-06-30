'use client'

import { motion } from 'framer-motion'
import type { AuraMode } from '@/lib/aura/types'
import AuraModeSelector from './AuraModeSelector'
import AuraSuggestedPrompts from './AuraSuggestedPrompts'

interface AuraEmptyStateProps {
  mode: AuraMode
  onModeChange: (mode: AuraMode) => void
  onPromptSelect: (text: string) => void
}

/**
 * Empty state shown before any messages in the Aura chat workspace.
 * Premium headline with mode selector and suggested prompts.
 */
export default function AuraEmptyState({
  mode,
  onModeChange,
  onPromptSelect,
}: AuraEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -10, filter: 'blur(6px)', transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full py-12"
    >
      {/* Headline */}
      <h1
        className="mb-3"
        style={{
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: 'clamp(2rem, 5vw, 2.8rem)',
          fontWeight: 400,
          lineHeight: 1.15,
          color: 'rgba(255, 255, 255, 0.88)',
          letterSpacing: '-0.02em',
        }}
      >
        What should we refine today?
      </h1>

      <p
        className="mb-10"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.85rem',
          fontWeight: 300,
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.4)',
          maxWidth: '32rem',
        }}
      >
        Ask Aura to plan an outfit, improve your wardrobe, or build your next style move.
      </p>

      {/* Mode selector */}
      <div className="mb-8">
        <AuraModeSelector activeMode={mode} onSelect={onModeChange} />
      </div>

      {/* Suggested prompts */}
      <AuraSuggestedPrompts mode={mode} onSelect={onPromptSelect} />
    </motion.div>
  )
}
