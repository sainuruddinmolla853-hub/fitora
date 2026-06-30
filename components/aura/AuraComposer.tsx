'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SendIcon, CameraIcon, MicIcon } from './AuraIcons'

interface AuraComposerProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  isLoading: boolean
}

/**
 * Premium glass-pill composer with:
 * - Auto-sizing textarea
 * - Enter to send, Shift+Enter for newline
 * - Disabled camera/voice buttons with "coming next" tooltips
 * - Animated send button appearance
 */
export default function AuraComposer({
  value,
  onChange,
  onSend,
  isLoading,
}: AuraComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const hasText = value.trim().length > 0

  // Auto-resize textarea
  const adjustHeight = useCallback(() => {
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, 140)}px`
    }
  }, [])

  useEffect(() => {
    adjustHeight()
  }, [value, adjustHeight])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (hasText && !isLoading) {
        onSend()
      }
    }
  }

  return (
    <div className="w-full">
      <div
        className="relative flex items-end gap-1.5 rounded-[1.5rem] p-2 transition-all duration-400"
        style={{
          background: isFocused
            ? 'rgba(255, 255, 255, 0.05)'
            : 'rgba(255, 255, 255, 0.03)',
          border: isFocused
            ? '1px solid rgba(202, 138, 4, 0.2)'
            : '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: isFocused
            ? '0 12px 40px rgba(0, 0, 0, 0.4), 0 0 60px rgba(202, 138, 4, 0.04)'
            : '0 8px 30px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Camera button — disabled */}
        <button
          type="button"
          disabled
          title="Camera assistant coming next"
          aria-label="Camera assistant coming next"
          className="p-2.5 rounded-full transition-colors cursor-not-allowed"
          style={{ color: 'rgba(255, 255, 255, 0.2)' }}
        >
          <CameraIcon size={18} />
        </button>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Aura..."
          rows={1}
          className="flex-1 resize-none border-none outline-none py-2.5 px-2"
          style={{
            background: 'transparent',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.88rem',
            fontWeight: 300,
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.88)',
            caretColor: '#CA8A04',
            maxHeight: '140px',
          }}
        />

        {/* Voice / Send toggle */}
        <AnimatePresence mode="popLayout">
          {hasText ? (
            <motion.button
              key="send"
              type="button"
              onClick={onSend}
              disabled={isLoading}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="cursor-pointer p-2.5 rounded-full transition-all disabled:opacity-40"
              style={{
                background: 'linear-gradient(135deg, #CA8A04, #A16207)',
                color: '#050505',
                boxShadow: '0 4px 16px rgba(202, 138, 4, 0.2)',
              }}
              aria-label="Send message"
            >
              <SendIcon size={16} />
            </motion.button>
          ) : (
            <motion.button
              key="voice"
              type="button"
              disabled
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              title="Voice assistant coming next"
              aria-label="Voice assistant coming next"
              className="p-2.5 rounded-full cursor-not-allowed"
              style={{ color: 'rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.04)' }}
            >
              <MicIcon size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Disclaimer */}
      <p
        className="text-center mt-3 px-4"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.62rem',
          fontWeight: 400,
          color: 'rgba(255, 255, 255, 0.2)',
          letterSpacing: '0.02em',
        }}
      >
        Aura can make mistakes. Use it as style intelligence, not absolute truth.
      </p>
    </div>
  )
}
