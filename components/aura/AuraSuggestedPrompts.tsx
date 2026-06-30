'use client'

import { motion } from 'framer-motion'
import type { AuraMode } from '@/lib/aura/types'
import { SUGGESTED_PROMPTS } from '@/lib/aura/constants'
import { SparkleIcon } from './AuraIcons'

interface AuraSuggestedPromptsProps {
  mode: AuraMode
  onSelect: (text: string) => void
}

/**
 * Suggested prompt chips that contextually change based on active mode.
 * Clicking fills the composer with the prompt text.
 */
export default function AuraSuggestedPrompts({ mode, onSelect }: AuraSuggestedPromptsProps) {
  const prompts = SUGGESTED_PROMPTS[mode] || SUGGESTED_PROMPTS.stylist

  return (
    <div className="flex flex-wrap gap-2.5">
      {prompts.map((prompt, idx) => (
        <motion.button
          key={`${mode}-${idx}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
          onClick={() => onSelect(prompt.text)}
          className="cursor-pointer group flex items-center gap-2 rounded-full px-4 py-2.5 transition-all duration-300"
          style={{
            background: 'rgba(255, 255, 255, 0.025)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.025)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)'
          }}
          aria-label={prompt.text}
        >
          <span style={{ color: 'rgba(202, 138, 4, 0.5)' }}>
            <SparkleIcon size={12} />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.78rem',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.6)',
              letterSpacing: '0.01em',
            }}
          >
            {prompt.text}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
