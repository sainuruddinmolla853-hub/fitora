'use client'

import { useState, useEffect, useCallback } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import type { AuraMode, AuraConversation } from '@/lib/aura/types'
import AuraSidebar from './AuraSidebar'
import AuraChatFeed from './AuraChatFeed'
import AuraIntelligencePanel from './AuraIntelligencePanel'
import { MenuIcon, ChevronLeftIcon } from './AuraIcons'

/**
 * AuraShell — the root orchestrator for the Aura Hub 3-panel layout.
 *
 * Responsibilities:
 * - Manages chat state via useChat + DefaultChatTransport
 * - Manages conversation list via /api/aura/conversations
 * - Manages mode selection
 * - Provides responsive 3-panel layout (sidebar / chat / intelligence)
 * - Handles mobile sidebar toggle
 */
export default function AuraShell() {
  // ── Mode & conversation state ──────────────────────────────────────
  const [mode, setMode] = useState<AuraMode>('stylist')
  const [conversations, setConversations] = useState<AuraConversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [isLoadingConversations, setIsLoadingConversations] = useState(true)
  const [showSidebar, setShowSidebar] = useState(false)
  const [showRightPanel, setShowRightPanel] = useState(false)

  // ── Chat state ─────────────────────────────────────────────────────
  const [input, setInput] = useState('')

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isLoading = status !== 'ready'

  // ── Fetch conversations on mount ───────────────────────────────────
  const fetchConversations = useCallback(async () => {
    try {
      const res = await fetch('/api/aura/conversations')
      if (res.ok) {
        const data = await res.json()
        setConversations(data.conversations || [])
      }
    } catch {
      // Conversations fetch failed — chat still works without history
    } finally {
      setIsLoadingConversations(false)
    }
  }, [])

  useEffect(() => {
    fetchConversations()
  }, [fetchConversations])

  // ── Handlers ───────────────────────────────────────────────────────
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
      const conv = conversations.find((c) => c.id === id)
      if (conv) {
        setMode(conv.mode)
      }
      // Clear local messages — full history loading comes next sprint
      setMessages([])
      setInput('')
      setShowSidebar(false)
    },
    [conversations, setMessages]
  )

  const handleModeChange = useCallback((newMode: AuraMode) => {
    setMode(newMode)
  }, [])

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

  // ── Active conversation title ──────────────────────────────────────
  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const conversationTitle = activeConversation?.title || 'New Aura Chat'

  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ background: '#070708', color: '#FBFBFB' }}
    >
      {/* ── Mobile top bar ────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-4 py-3 lg:hidden shrink-0"
        style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}
      >
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="cursor-pointer p-2 rounded-lg"
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
          aria-label="Toggle sidebar"
        >
          {showSidebar ? <ChevronLeftIcon /> : <MenuIcon />}
        </button>
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: '#CA8A04', boxShadow: '0 0 6px rgba(202, 138, 4, 0.5)' }}
          />
          <span
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Aura
          </span>
        </div>
        <button
          onClick={() => setShowRightPanel(!showRightPanel)}
          className="cursor-pointer p-2 rounded-lg"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 500,
            color: 'rgba(202, 138, 4, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
          aria-label="Toggle intelligence panel"
        >
          Intel
        </button>
      </div>

      {/* ── Main 3-panel layout ───────────────────────────────────────── */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Left sidebar — hidden on mobile unless toggled */}
        <div
          className={`
            ${showSidebar ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0
            fixed lg:relative inset-y-0 left-0 z-40
            w-[280px] shrink-0 transition-transform duration-300 ease-out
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
          />
        </div>

        {/* Mobile sidebar backdrop */}
        {showSidebar && (
          <div
            className="fixed inset-0 z-30 lg:hidden"
            style={{ background: 'rgba(0, 0, 0, 0.6)' }}
            onClick={() => setShowSidebar(false)}
          />
        )}

        {/* Center chat workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          <AuraChatFeed
            messages={messages}
            input={input}
            isLoading={isLoading}
            mode={mode}
            conversationTitle={conversationTitle}
            onInputChange={setInput}
            onSend={handleSend}
            onModeChange={handleModeChange}
            onPromptSelect={handlePromptSelect}
          />
        </div>

        {/* Right intelligence panel — hidden on mobile unless toggled */}
        <div
          className={`
            ${showRightPanel ? 'translate-x-0' : 'translate-x-full'}
            xl:translate-x-0
            fixed xl:relative inset-y-0 right-0 z-40
            w-[320px] shrink-0 transition-transform duration-300 ease-out
          `}
          style={{
            background: '#070708',
            borderLeft: '1px solid rgba(255, 255, 255, 0.04)',
          }}
        >
          <AuraIntelligencePanel />
        </div>

        {/* Mobile right panel backdrop */}
        {showRightPanel && (
          <div
            className="fixed inset-0 z-30 xl:hidden"
            style={{ background: 'rgba(0, 0, 0, 0.6)' }}
            onClick={() => setShowRightPanel(false)}
          />
        )}
      </div>
    </div>
  )
}
