'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MicIcon, CloseIcon, SparkleIcon } from './AuraIcons'

interface AuraVoiceLauncherProps {
  isOpen: boolean
  onClose: () => void
  voiceAvailable: boolean
  onStartVoiceSession?: () => void
}

/**
 * Aura Voice — premium launcher sheet.
 *
 * Stage 0A: truthful placeholder that does NOT request microphone permission,
 * does NOT create a conversation, and does NOT call /api/chat.
 *
 * When voiceAvailable becomes true in a future implementation,
 * onStartVoiceSession must be present for the Start button to activate.
 */
export default function AuraVoiceLauncher({
  isOpen,
  onClose,
  voiceAvailable,
  onStartVoiceSession,
}: AuraVoiceLauncherProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  // Capture the element that triggered the open
  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement
    }
  }, [isOpen])

  // Focus close button on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => closeRef.current?.focus(), 80)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  // Escape to close
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    },
    [onClose]
  )

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleKeyDown])

  // Restore focus on close
  useEffect(() => {
    if (!isOpen && triggerRef.current) {
      triggerRef.current.focus()
      triggerRef.current = null
    }
  }, [isOpen])

  const canStart = voiceAvailable && typeof onStartVoiceSession === 'function'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60]"
            style={{ background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Aura Voice"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 top-auto z-[61] mx-auto max-w-[420px] rounded-3xl p-6 sm:p-8 sm:inset-x-auto sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
            style={{
              background: 'rgba(12, 10, 9, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 32px 100px rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(24px)',
            }}
          >
            {/* Close */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 cursor-pointer transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04]"
              style={{ color: 'rgba(255, 255, 255, 0.4)' }}
              aria-label="Close Aura Voice"
            >
              <CloseIcon size={16} />
            </button>

            {/* Content */}
            <div className="flex flex-col items-center text-center">
              {/* Aura mark */}
              <div
                className="flex items-center justify-center rounded-full mb-5"
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'rgba(202, 138, 4, 0.08)',
                  border: '1px solid rgba(202, 138, 4, 0.15)',
                }}
              >
                <MicIcon size={24} />
              </div>

              <div className="flex items-center gap-2 mb-3">
                <SparkleIcon size={12} />
                <h2
                  style={{
                    fontFamily: 'var(--font-cormorant), Georgia, serif',
                    fontSize: '1.3rem',
                    fontWeight: 500,
                    color: '#FBFBFB',
                    letterSpacing: '0.06em',
                  }}
                >
                  Aura Voice
                </h2>
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.82rem',
                  fontWeight: 300,
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.55)',
                  maxWidth: '280px',
                }}
              >
                Talk naturally with your personal fashion intelligence.
              </p>

              {/* Mic status */}
              <div
                className="flex items-center gap-2 mt-6 px-4 py-2 rounded-full"
                style={{
                  background: voiceAvailable
                    ? 'rgba(34, 197, 94, 0.08)'
                    : 'rgba(255, 255, 255, 0.03)',
                  border: voiceAvailable
                    ? '1px solid rgba(34, 197, 94, 0.15)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: voiceAvailable
                      ? 'rgba(34, 197, 94, 0.7)'
                      : 'rgba(255, 255, 255, 0.25)',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    color: voiceAvailable
                      ? 'rgba(34, 197, 94, 0.7)'
                      : 'rgba(255, 255, 255, 0.35)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  {voiceAvailable ? 'Ready' : 'Coming next'}
                </span>
              </div>

              {/* Start button */}
              <button
                type="button"
                disabled={!canStart}
                onClick={canStart ? onStartVoiceSession : undefined}
                className={`mt-6 w-full max-w-[240px] rounded-full py-3 px-6 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04] ${
                  canStart
                    ? 'cursor-pointer hover:opacity-90'
                    : 'cursor-not-allowed'
                }`}
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  background: canStart
                    ? 'linear-gradient(135deg, #CA8A04, #A16207)'
                    : 'rgba(255, 255, 255, 0.04)',
                  color: canStart ? '#050505' : 'rgba(255, 255, 255, 0.3)',
                  border: canStart
                    ? 'none'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                }}
                aria-label="Start Aura Voice"
                aria-disabled={!canStart}
              >
                {canStart ? 'Start Voice Session' : 'Coming Next'}
              </button>

              {/* Privacy note */}
              <p
                className="mt-5"
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.6rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.22)',
                  lineHeight: 1.5,
                  maxWidth: '260px',
                }}
              >
                Microphone access starts only after you choose Start. Voice sessions are private by default.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
