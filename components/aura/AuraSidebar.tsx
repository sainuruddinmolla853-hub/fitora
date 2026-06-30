'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import type { AuraMode, AuraConversation } from '@/lib/aura/types'
import { AURA_MODES } from '@/lib/aura/constants'
import { PlusIcon, ShieldIcon } from './AuraIcons'

interface AuraSidebarProps {
  conversations: AuraConversation[]
  activeConversationId: string | null
  activeMode: AuraMode
  isLoadingConversations: boolean
  onNewChat: () => void
  onSelectConversation: (id: string) => void
  onModeShortcut: (mode: AuraMode) => void
}

/**
 * Left sidebar — ChatGPT-style conversation history.
 * Brand header, new chat button, mode shortcuts, conversation list.
 */
export default function AuraSidebar({
  conversations,
  activeConversationId,
  activeMode,
  isLoadingConversations,
  onNewChat,
  onSelectConversation,
  onModeShortcut,
}: AuraSidebarProps) {
  const [hasMounted, setHasMounted] = useState(false)
  useEffect(() => setHasMounted(true), [])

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
        <div className="flex items-center gap-2.5 mb-1">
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
        </div>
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
            color: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          Modes
        </p>
        <div className="space-y-0.5">
          {AURA_MODES.filter((m) => m.available).map((mode) => (
            <button
              key={mode.key}
              onClick={() => onModeShortcut(mode.key)}
              className="cursor-pointer w-full text-left px-3 py-2 rounded-lg transition-all duration-200"
              style={{
                background:
                  activeMode === mode.key
                    ? 'rgba(202, 138, 4, 0.06)'
                    : 'transparent',
                color:
                  activeMode === mode.key
                    ? 'rgba(202, 138, 4, 0.7)'
                    : 'rgba(255, 255, 255, 0.35)',
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.7rem',
                fontWeight: 400,
              }}
              aria-label={`Switch to ${mode.label}`}
            >
              {mode.label}
            </button>
          ))}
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
            color: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          History
        </p>

        {isLoadingConversations && !hasMounted ? (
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
          <p
            className="px-1 py-4"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.7rem',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.18)',
              lineHeight: 1.6,
            }}
          >
            No Aura sessions yet
          </p>
        ) : (
          <div className="space-y-0.5">
            {conversations.map((conv, idx) => {
              const isActive = conv.id === activeConversationId
              return (
                <motion.button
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
                >
                  <span
                    className="block truncate"
                    style={{
                      fontFamily: 'var(--font-montserrat), sans-serif',
                      fontSize: '0.72rem',
                      fontWeight: isActive ? 500 : 400,
                      color: isActive
                        ? 'rgba(255, 255, 255, 0.7)'
                        : 'rgba(255, 255, 255, 0.4)',
                    }}
                  >
                    {conv.title}
                  </span>
                  <span
                    className="block mt-0.5"
                    style={{
                      fontFamily: 'var(--font-montserrat), sans-serif',
                      fontSize: '0.58rem',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.15)',
                      textTransform: 'capitalize',
                    }}
                  >
                    {conv.mode}
                  </span>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>

      {/* Bottom privacy note */}
      <div
        className="px-5 py-4 flex items-center gap-2 shrink-0"
        style={{ borderTop: '1px solid rgba(255, 255, 255, 0.03)' }}
      >
        <span style={{ color: 'rgba(202, 138, 4, 0.3)' }}>
          <ShieldIcon size={11} />
        </span>
        <span
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.56rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.15)',
          }}
        >
          Private fashion intelligence
        </span>
      </div>
    </div>
  )
}
