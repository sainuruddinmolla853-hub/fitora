'use client'

import { motion } from 'framer-motion'
import type { AuraMode, AuraModeConfig } from '@/lib/aura/types'
import { AURA_MODES } from '@/lib/aura/constants'

interface AuraModeSelectorProps {
  activeMode: AuraMode
  onSelect: (mode: AuraMode) => void
}

/**
 * Premium mode selector pills.
 * Active mode gets a gold accent. Unavailable modes are visually dimmed.
 */
export default function AuraModeSelector({ activeMode, onSelect }: AuraModeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {AURA_MODES.map((mode: AuraModeConfig) => {
        const isActive = activeMode === mode.key
        const isAvailable = mode.available

        return (
          <motion.button
            key={mode.key}
            onClick={() => isAvailable && onSelect(mode.key)}
            disabled={!isAvailable}
            whileTap={isAvailable ? { scale: 0.97 } : undefined}
            className="cursor-pointer relative rounded-full px-4 py-2 transition-all duration-300"
            style={{
              background: isActive
                ? 'rgba(202, 138, 4, 0.12)'
                : 'rgba(255, 255, 255, 0.02)',
              border: isActive
                ? '1px solid rgba(202, 138, 4, 0.3)'
                : '1px solid rgba(255, 255, 255, 0.06)',
              opacity: isAvailable ? 1 : 0.4,
              cursor: isAvailable ? 'pointer' : 'not-allowed',
            }}
            title={!isAvailable ? `${mode.label} — coming next` : mode.description}
            aria-label={`${mode.label}${!isAvailable ? ' — coming next' : ''}`}
          >
            <span
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                color: isActive ? '#CA8A04' : 'rgba(255, 255, 255, 0.5)',
              }}
            >
              {mode.label}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
