'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SendIcon, CameraIcon, MicIcon } from './AuraIcons'

interface AuraComposerProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  isLoading: boolean
  autoFocus?: boolean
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
  autoFocus = false,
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

  // Auto-focus safely on mount
  useEffect(() => {
    if (autoFocus && !isLoading && textareaRef.current) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [autoFocus, isLoading])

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
        {/* Left Utils: Camera & Mic */}
        <div className="flex items-center gap-1 mb-1 ml-1 shrink-0">
          <button
            type="button"
            disabled
            title="Camera assistant coming next"
            aria-label="Camera assistant coming next"
            className="p-1.5 rounded-full cursor-not-allowed"
            style={{ color: 'rgba(255, 255, 255, 0.2)' }}
          >
            <CameraIcon size={18} />
          </button>
          
          <button
            type="button"
            disabled
            title="Voice assistant coming next"
            aria-label="Voice assistant coming next"
            className="p-1.5 rounded-full cursor-not-allowed"
            style={{ color: 'rgba(255, 255, 255, 0.2)' }}
          >
            <MicIcon size={18} />
          </button>
        </div>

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

        {/* Right Util: Send button (visually stable) */}
        <div className="shrink-0 mb-0.5 mr-0.5">
          <motion.button
            type="button"
            onClick={onSend}
            disabled={!hasText || isLoading}
            initial={false}
            animate={{
              opacity: hasText ? 1 : 0.25,
              scale: hasText ? 1 : 0.9,
            }}
            transition={{ duration: 0.2 }}
            className={`p-2 rounded-full transition-colors ${
              hasText ? 'cursor-pointer' : 'cursor-default'
            }`}
            style={{
              background: hasText 
                ? 'linear-gradient(135deg, #CA8A04, #A16207)' 
                : 'rgba(255, 255, 255, 0.04)',
              color: hasText ? '#050505' : 'rgba(255, 255, 255, 0.3)',
              boxShadow: hasText ? '0 4px 16px rgba(202, 138, 4, 0.2)' : 'none',
            }}
            aria-label="Send message"
          >
            <SendIcon size={16} />
          </motion.button>
        </div>
      </div>

      {/* Disclaimer */}
      <p
        className="text-center mt-3 px-4"
        style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontSize: '0.62rem',
          fontWeight: 400,
          color: 'rgba(255, 255, 255, 0.28)',
          letterSpacing: '0.02em',
        }}
      >
        Aura can make mistakes. Use it as style intelligence, not absolute truth.
      </p>
    </div>
  )
}
