'use client'

import { motion } from 'framer-motion'
import type { UIMessage } from 'ai'

/**
 * Renders a single message in the Aura chat feed.
 * User messages: right-aligned with subtle card.
 * Assistant messages: left-aligned with AURA label and gold dot.
 *
 * Supports paragraphs via double-newline splitting — no heavy markdown library.
 */
export default function AuraMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === 'user'

  // Extract text content from message parts
  const textContent = message.parts
    ?.map((p) => (p.type === 'text' ? p.text : ''))
    .join('') || ''

  if (!textContent) return null

  // Split into paragraphs for readable rendering
  const paragraphs = textContent.split(/\n\n+/).filter(Boolean)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`w-full ${isUser ? 'flex justify-end' : ''}`}
    >
      {isUser ? (
        /* ── User message ─────────────────────────────── */
        <div className="max-w-[80%] md:max-w-[70%]">
          <span
            className="block text-right uppercase tracking-[0.18em] mb-2"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.58rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.3)',
            }}
          >
            You
          </span>
          <div
            className="rounded-2xl px-5 py-4"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.9rem',
                fontWeight: 400,
                lineHeight: 1.7,
                color: 'rgba(255, 255, 255, 0.85)',
              }}
            >
              {textContent}
            </p>
          </div>
        </div>
      ) : (
        /* ── Assistant message ─────────────────────────── */
        <div className="max-w-[90%] md:max-w-[80%]">
          <span
            className="flex items-center gap-2 uppercase tracking-[0.18em] mb-3"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.58rem',
              fontWeight: 500,
              color: '#CA8A04',
            }}
          >
            <motion.span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: '#CA8A04', boxShadow: '0 0 6px rgba(202, 138, 4, 0.6)' }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            AURA
          </span>
          <div className="space-y-4">
            {paragraphs.map((paragraph, idx) => {
              // Render numbered items and bullet-like lines with better spacing
              const lines = paragraph.split('\n')
              return (
                <div key={idx}>
                  {lines.map((line, lineIdx) => (
                    <p
                      key={lineIdx}
                      style={{
                        fontFamily: 'var(--font-montserrat), sans-serif',
                        fontSize: '0.88rem',
                        fontWeight: 300,
                        lineHeight: 1.8,
                        color: 'rgba(255, 255, 255, 0.78)',
                        letterSpacing: '0.01em',
                        marginBottom: lineIdx < lines.length - 1 ? '0.35rem' : 0,
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </motion.div>
  )
}
