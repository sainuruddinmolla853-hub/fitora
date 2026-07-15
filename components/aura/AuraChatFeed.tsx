'use client'

import { useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { UIMessage } from 'ai'
import type { AuraMode } from '@/lib/aura/types'
import type { AuraLiveCapabilities } from '@/lib/aura/capabilities'
import AuraMessage from './AuraMessage'
import AuraEmptyState from './AuraEmptyState'
import AuraTypingState from './AuraTypingState'
import AuraComposer from './AuraComposer'

interface AuraChatFeedProps {
  messages: UIMessage[]
  input: string
  isLoading: boolean
  isLoadingMessages: boolean
  mode: AuraMode
  conversationTitle: string
  onInputChange: (value: string) => void
  onSend: () => void
  onPromptSelect: (text: string) => void
  firstName: string
  error: string | null
  onDismissError: () => void
  capabilities: AuraLiveCapabilities
  onOpenVoice: () => void
  onOpenLive: () => void
}

/**
 * Center panel — the main Aura chat workspace.
 *
 * Empty state: greeting, prompts, and composer are grouped together
 * and vertically centered — composer feels like the primary action.
 *
 * Messages state: scrollable feed with composer pinned at bottom.
 * Bottom padding on scroll container ensures composer never covers messages.
 */
export default function AuraChatFeed({
  messages,
  input,
  isLoading,
  isLoadingMessages,
  mode,
  conversationTitle,
  onInputChange,
  onSend,
  onPromptSelect,
  firstName,
  error,
  onDismissError,
  capabilities,
  onOpenVoice,
  onOpenLive,
}: AuraChatFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const hasMessages = messages.length > 0
  const lastMessage = messages[messages.length - 1]
  const lastMessageText = lastMessage?.parts
    ?.map((p) => (p.type === 'text' ? p.text : ''))
    .join('') || ''
  // Show typing when sending AND either last message is from user,
  // or the assistant placeholder exists but has no content yet
  const showTyping =
    isLoading && messages.length > 0 && (
      lastMessage?.role === 'user' ||
      (lastMessage?.role === 'assistant' && !lastMessageText)
    )

  // Auto-dismiss error after 6 seconds
  useEffect(() => {
    if (!error) return
    const timer = setTimeout(onDismissError, 6000)
    return () => clearTimeout(timer)
  }, [error, onDismissError])

  // Shared composer props
  const composerProps = {
    value: input,
    onChange: onInputChange,
    onSend,
    isLoading,
    capabilities,
    onOpenVoice,
    onOpenLive,
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}
      >
        <div className="flex items-center gap-3">
          <h2
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.78rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.6)',
              letterSpacing: '0.02em',
            }}
          >
            {hasMessages ? conversationTitle : 'New Session'}
          </h2>
          <span
            className="rounded-full px-2.5 py-0.5"
            style={{
              background: 'rgba(202, 138, 4, 0.08)',
              border: '1px solid rgba(202, 138, 4, 0.15)',
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.58rem',
              fontWeight: 500,
              color: 'rgba(202, 138, 4, 0.7)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            {mode}
          </span>
        </div>
        <span
          className="flex items-center gap-1.5"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 500,
            color: 'rgba(202, 138, 4, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
          }}
        >
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'rgba(202, 138, 4, 0.6)' }}
          />
          Aura Active
        </span>
      </div>

      {/* Error banner */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0 px-6"
          >
            <div
              className="flex items-center justify-between rounded-lg px-4 py-2.5 mt-2"
              style={{
                background: 'rgba(220, 38, 38, 0.08)',
                border: '1px solid rgba(220, 38, 38, 0.15)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.72rem',
                  fontWeight: 400,
                  color: 'rgba(252, 165, 165, 0.85)',
                }}
              >
                {error}
              </span>
              <button
                onClick={onDismissError}
                className="cursor-pointer ml-3 px-2 py-0.5 rounded text-xs"
                style={{ color: 'rgba(252, 165, 165, 0.6)' }}
                type="button"
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading messages skeleton */}
      {isLoadingMessages ? (
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-12">
          <div className="space-y-6 w-full max-w-[800px]">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <div
                  className="h-3 rounded-full animate-pulse"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    width: i === 2 ? '60%' : '80%',
                  }}
                />
                <div
                  className="h-3 rounded-full animate-pulse"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    width: i === 1 ? '70%' : '50%',
                  }}
                />
              </div>
            ))}
          </div>
          <p
            className="mt-6"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.68rem',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.25)',
            }}
          >
            Loading conversation…
          </p>
        </div>
      ) : !hasMessages ? (
        /* ── Empty state: vertically centered with inline composer ─── */
        <div className="flex-1 flex flex-col justify-center px-6 py-6 min-h-0 overflow-y-auto">
          <AuraEmptyState
            mode={mode}
            onPromptSelect={onPromptSelect}
            firstName={firstName}
          />

          {/* Composer sits directly below prompts */}
          <div className="max-w-[800px] mx-auto w-full mt-6">
            <AuraComposer {...composerProps} autoFocus />
          </div>
        </div>
      ) : (
        /* ── Chat feed with pinned bottom composer ────────────────── */
        <>
          <div className="flex-1 overflow-y-auto px-6 py-6 min-h-0">
            <div className="space-y-8 max-w-[800px] w-full mx-auto pb-4">
              {messages.map((m) => (
                <AuraMessage key={m.id} message={m} />
              ))}
              <AnimatePresence>
                {showTyping && <AuraTypingState />}
              </AnimatePresence>
              <div ref={scrollRef} className="h-4" />
            </div>
          </div>

          <div className="shrink-0 px-6 pb-5 pt-2">
            <div className="max-w-[800px] w-full mx-auto">
              <AuraComposer {...composerProps} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
