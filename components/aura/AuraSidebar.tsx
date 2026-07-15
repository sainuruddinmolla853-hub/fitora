'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import type { AuraMode, AuraConversation } from '@/lib/aura/types'
import { AURA_MODES } from '@/lib/aura/constants'
import { PlusIcon, ShieldIcon, ChevronLeftIcon } from './AuraIcons'

interface AuraSidebarProps {
  conversations: AuraConversation[]
  activeConversationId: string | null
  activeMode: AuraMode
  isLoadingConversations: boolean
  onNewChat: () => void
  onSelectConversation: (id: string) => void
  onModeShortcut: (mode: AuraMode) => void
  firstName: string
}

/**
 * Left sidebar — ChatGPT-style conversation history.
 * Brand header, new chat button, mode shortcuts, conversation list,
 * and personalized private session footer.
 */
export default function AuraSidebar({
  conversations,
  activeConversationId,
  activeMode,
  isLoadingConversations,
  onNewChat,
  onSelectConversation,
  onModeShortcut,
  firstName,
}: AuraSidebarProps) {
  const [hasMounted, setHasMounted] = useState(false)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasMounted(true)
  }, [])

  return (
    <div
      className="flex flex-col h-full"
      style={{
        background: 'rgba(255, 255, 255, 0.015)',
        borderRight: '1px solid rgba(255, 255, 255, 0.04)',
      }}
    >
      {/* Brand header */}
      <div className="px-5 pt-5 pb-4">
        <Link href="/dashboard" className="flex items-center gap-2.5 mb-1 hover:opacity-80 transition-opacity">
          <ChevronLeftIcon size={14} />
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: '#CA8A04', boxShadow: '0 0 8px rgba(202, 138, 4, 0.6)' }}
          />
          <span
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Fitora
          </span>
        </Link>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.62rem',
            fontWeight: 500,
            color: 'rgba(202, 138, 4, 0.5)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Aura Hub
        </p>
      </div>

      {/* New chat button */}
      <div className="px-4 mb-4">
        <button
          onClick={onNewChat}
          type="button"
          className="cursor-pointer w-full flex items-center justify-center gap-2 rounded-xl py-2.5 transition-all duration-300"
          style={{
            background: 'rgba(202, 138, 4, 0.06)',
            border: '1px solid rgba(202, 138, 4, 0.12)',
            color: 'rgba(202, 138, 4, 0.7)',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.72rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(202, 138, 4, 0.1)'
            e.currentTarget.style.borderColor = 'rgba(202, 138, 4, 0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(202, 138, 4, 0.06)'
            e.currentTarget.style.borderColor = 'rgba(202, 138, 4, 0.12)'
          }}
          aria-label="Start new Aura chat"
        >
          <PlusIcon size={14} />
          New Chat
        </button>
      </div>

      {/* Mode shortcuts */}
      <div className="px-4 mb-4">
        <p
          className="uppercase tracking-[0.15em] mb-2 px-1"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.52rem',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.25)',
          }}
        >
          Modes
        </p>
        <div className="space-y-0.5">
          {AURA_MODES.filter(m => m.available).map((mode) => {
            const isActive = activeMode === mode.key

            return (
              <button
                type="button"
                key={mode.key}
                onClick={() => onModeShortcut(mode.key)}
                className="w-full text-left px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer"
                style={{
                  background: isActive
                    ? 'rgba(202, 138, 4, 0.06)'
                    : 'transparent',
                  color: isActive
                    ? 'rgba(202, 138, 4, 0.85)'
                    : 'rgba(255, 255, 255, 0.5)',
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: isActive ? 500 : 400,
                }}
                aria-label={mode.label}
              >
                <span className="flex items-center justify-between">
                  <span>{mode.label}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Divider */}
      <div
        className="mx-5 mb-3"
        style={{ height: '1px', background: 'rgba(255, 255, 255, 0.04)' }}
      />

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto px-4 min-h-0">
        <p
          className="uppercase tracking-[0.15em] mb-2 px-1"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.52rem',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.25)',
          }}
        >
          Aura History
        </p>

        {isLoadingConversations ? (
          <div className="space-y-2 px-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-10 rounded-lg animate-pulse"
                style={{ background: 'rgba(255, 255, 255, 0.03)' }}
              />
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <div className="px-1 py-4 space-y-1.5">
            <p
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.7rem',
                fontWeight: 500,
                color: 'rgba(255, 255, 255, 0.5)',
              }}
            >
              No Aura sessions yet
            </p>
            <p
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.58rem',
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.25)',
                lineHeight: 1.5,
              }}
            >
              Start a new chat to build your style history.
            </p>
          </div>
        ) : (
          <div className="space-y-0.5">
            {conversations.map((conv, idx) => {
              const isActive = conv.id === activeConversationId
              return (
                <motion.button
                  type="button"
                  key={conv.id}
                  initial={hasMounted ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  onClick={() => onSelectConversation(conv.id)}
                  className="cursor-pointer w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200"
                  style={{
                    background: isActive
                      ? 'rgba(202, 138, 4, 0.06)'
                      : 'transparent',
                    borderLeft: isActive
                      ? '2px solid rgba(202, 138, 4, 0.4)'
                      : '2px solid transparent',
                  }}
                  aria-label={`Open conversation: ${conv.title}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span
                    className="block truncate"
                    style={{
                      fontFamily: 'var(--font-montserrat), sans-serif',
                      fontSize: '0.72rem',
                      fontWeight: isActive ? 500 : 400,
                      color: isActive
                        ? 'rgba(255, 255, 255, 0.75)'
                        : 'rgba(255, 255, 255, 0.45)',
                    }}
                  >
                    {conv.title}
                  </span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span
                      style={{
                        fontFamily: 'var(--font-montserrat), sans-serif',
                        fontSize: '0.58rem',
                        fontWeight: 400,
                        color: 'rgba(255, 255, 255, 0.2)',
                        textTransform: 'capitalize',
                      }}
                    >
                      {conv.mode}
                    </span>
                    {conv.updated_at && (
                      <span
                        style={{
                          fontFamily: 'var(--font-montserrat), sans-serif',
                          fontSize: '0.5rem',
                          fontWeight: 400,
                          color: 'rgba(255, 255, 255, 0.15)',
                        }}
                      >
                        {new Date(conv.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                  </div>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>

      {/* Bottom — personalized private session */}
      <Link
        href="/profile"
        className="px-4 py-3 flex items-center gap-3 shrink-0 min-w-0 cursor-pointer hover:bg-white/5 transition-colors"
        style={{ borderTop: '1px solid rgba(255, 255, 255, 0.04)' }}
      >
        <div
          className="flex-shrink-0 flex items-center justify-center rounded-full"
          style={{
            width: '28px',
            height: '28px',
            background: 'rgba(202, 138, 4, 0.1)',
            border: '1px solid rgba(202, 138, 4, 0.2)',
            color: 'rgba(202, 138, 4, 0.8)',
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            fontSize: '0.8rem',
            fontWeight: 500,
            textTransform: 'uppercase',
          }}
        >
          {firstName.charAt(0) || 'U'}
        </div>
        <div className="flex flex-col min-w-0">
          <span
            className="truncate block"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.68rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.7)',
              letterSpacing: '0.01em',
            }}
          >
            {firstName}
          </span>
          <span
            className="flex items-center gap-1.5 truncate"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.55rem',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.35)',
              letterSpacing: '0.01em',
            }}
          >
            <ShieldIcon size={10} />
            Private session
          </span>
        </div>
      </Link>
    </div>
  )
}
