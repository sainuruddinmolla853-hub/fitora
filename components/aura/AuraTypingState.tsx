'use client'

import { motion } from 'framer-motion'

/**
 * Premium typing/thinking indicator shown while Aura is synthesizing a response.
 * Gold pulsing dot + animated shimmer line.
 */
export default function AuraTypingState({ statusText = "Aura is thinking" }: { statusText?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col items-start gap-3 py-4"
    >
      <span
        className="flex items-center gap-2 uppercase tracking-[0.18em]"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.6rem',
          fontWeight: 500,
          color: 'rgba(202, 138, 4, 0.6)',
        }}
      >
        <motion.span
          className="inline-block w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: '#CA8A04' }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {statusText}
      </span>

      {/* Shimmer line */}
      <div className="h-5 w-40 overflow-hidden flex items-center">
        <motion.div
          className="w-24 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #CA8A04, transparent)',
          }}
          animate={{ x: [-100, 160] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
