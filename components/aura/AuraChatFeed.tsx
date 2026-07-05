'use client'

import { useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { UIMessage } from 'ai'
import type { AuraMode } from '@/lib/aura/types'
import AuraMessage from './AuraMessage'
import AuraEmptyState from './AuraEmptyState'
import AuraTypingState from './AuraTypingState'
import AuraComposer from './AuraComposer'

interface AuraChatFeedProps {
  messages: UIMessage[]
  input: string
  isLoading: boolean
  mode: AuraMode
  conversationTitle: string
  onInputChange: (value: string) => void
  onSend: () => void
  onPromptSelect: (text: string) => void
  firstName: string
}

/**
 * Center panel — the main Aura chat workspace.
 *
 * Empty state: greeting, prompts, and composer are grouped together
 * and vertically centered — composer feels like the primary action.
 *
 * Messages state: scrollable feed with composer pinned at bottom.
 */
export default function AuraChatFeed({
  messages,
  input,
  isLoading,
  mode,
  conversationTitle,
  onInputChange,
  onSend,
  onPromptSelect,
  firstName,
}: AuraChatFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const hasMessages = messages.length > 0
  const showTyping =
    isLoading && messages.length > 0 && messages[messages.length - 1]?.role === 'user'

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

      {!hasMessages ? (
        /* ── Empty state: vertically centered with inline composer ─── */
        <div className="flex-1 flex flex-col justify-center px-6 py-6 min-h-0 overflow-y-auto">
          <AuraEmptyState
            mode={mode}
            onPromptSelect={onPromptSelect}
            firstName={firstName}
          />

          {/* Composer sits directly below prompts */}
          <div className="max-w-[800px] mx-auto w-full mt-6">
            <AuraComposer
              value={input}
              onChange={onInputChange}
              onSend={onSend}
              isLoading={isLoading}
              autoFocus
            />
          </div>
        </div>
      ) : (
        /* ── Chat feed with pinned bottom composer ────────────────── */
        <>
          <div className="flex-1 overflow-y-auto px-6 py-6 min-h-0">
            <div className="space-y-8 max-w-[800px] w-full mx-auto">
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
              <AuraComposer
                value={input}
                onChange={onInputChange}
                onSend={onSend}
                isLoading={isLoading}
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
