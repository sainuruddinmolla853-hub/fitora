'use client'

import { useState, useEffect, useCallback } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import type { AuraMode, AuraConversation, AuraShellProps } from '@/lib/aura/types'
import AuraSidebar from './AuraSidebar'
import AuraChatFeed from './AuraChatFeed'
import { MenuIcon, ChevronLeftIcon } from './AuraIcons'

/**
 * AuraShell — root orchestrator for the Aura Hub.
 *
 * Layout principle:
 * - Left sidebar for navigation/history/modes
 * - Centered main chat workspace
 * - No right intelligence panel in V1.x
 *
 * The active chat layout must stay visually consistent with the empty state.
 */
export default function AuraShell({ displayName, firstName }: AuraShellProps) {
  const [mode, setMode] = useState<AuraMode>('stylist')
  const [conversations, setConversations] = useState<AuraConversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [isLoadingConversations, setIsLoadingConversations] = useState(true)
  const [showSidebar, setShowSidebar] = useState(false)
  const [input, setInput] = useState('')

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isLoading = status !== 'ready'

  const fetchConversations = useCallback(async () => {
    try {
      const res = await fetch('/api/aura/conversations')

      if (res.ok) {
        const data = await res.json()
        setConversations(data.conversations || [])
      }
    } catch {
      // Conversation history can fail without breaking the chat experience.
    } finally {
      setIsLoadingConversations(false)
    }
  }, [])

  useEffect(() => {
    fetchConversations()
  }, [fetchConversations])

  const handleSend = useCallback(() => {
    const trimmed = input.trim()

    if (!trimmed || isLoading) return

    sendMessage({ text: trimmed })
    setInput('')
  }, [input, isLoading, sendMessage])

  const handleNewChat = useCallback(() => {
    setActiveConversationId(null)
    setMessages([])
    setInput('')
    setShowSidebar(false)
  }, [setMessages])

  const handleSelectConversation = useCallback(
    (id: string) => {
      setActiveConversationId(id)

      const conversation = conversations.find((item) => item.id === id)

      if (conversation) {
        setMode(conversation.mode)
      }

      // Full message history loading comes in the next sprint.
      setMessages([])
      setInput('')
      setShowSidebar(false)
    },
    [conversations, setMessages]
  )

  const handleModeShortcut = useCallback(
    (newMode: AuraMode) => {
      setMode(newMode)
      handleNewChat()
    },
    [handleNewChat]
  )

  const handlePromptSelect = useCallback((text: string) => {
    setInput(text)
  }, [])

  const activeConversation = conversations.find(
    (item) => item.id === activeConversationId
  )

  const conversationTitle = activeConversation?.title || 'New Aura Chat'

  return (
    <div
      className="h-screen overflow-hidden"
      style={{ background: '#070708', color: '#FBFBFB' }}
    >
      {/* Mobile top bar */}
      <div
        className="flex shrink-0 items-center justify-between px-4 py-3 lg:hidden"
        style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}
      >
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="cursor-pointer rounded-lg p-2"
          style={{ color: 'rgba(255, 255, 255, 0.55)' }}
          aria-label="Toggle sidebar"
          type="button"
        >
          {showSidebar ? <ChevronLeftIcon /> : <MenuIcon />}
        </button>

        <div className="flex items-center gap-2">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: '#CA8A04',
              boxShadow: '0 0 6px rgba(202, 138, 4, 0.5)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.58)',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Aura
          </span>
        </div>

        <div className="h-9 w-9" aria-hidden="true" />
      </div>

      <div className="flex h-full min-h-0">
        {/* Sidebar */}
        <div
          className={`
            ${showSidebar ? 'translate-x-0' : '-translate-x-full'}
            fixed inset-y-0 left-0 z-40 w-[280px] shrink-0
            transition-transform duration-300 ease-out
            lg:relative lg:translate-x-0
          `}
          style={{ background: '#070708' }}
        >
          <AuraSidebar
            conversations={conversations}
            activeConversationId={activeConversationId}
            activeMode={mode}
            isLoadingConversations={isLoadingConversations}
            onNewChat={handleNewChat}
            onSelectConversation={handleSelectConversation}
            onModeShortcut={handleModeShortcut}
            firstName={firstName}
          />
        </div>

        {showSidebar ? (
          <button
            className="fixed inset-0 z-30 cursor-default lg:hidden"
            style={{ background: 'rgba(0, 0, 0, 0.6)' }}
            onClick={() => setShowSidebar(false)}
            aria-label="Close sidebar"
            type="button"
          />
        ) : null}

        {/* Center workspace only */}
        <main className="min-w-0 flex-1">
          <AuraChatFeed
            messages={messages}
            input={input}
            isLoading={isLoading}
            mode={mode}
            conversationTitle={conversationTitle}
            onInputChange={setInput}
            onSend={handleSend}
            onPromptSelect={handlePromptSelect}
            firstName={firstName}
          />
        </main>
      </div>
    </div>
  )
}