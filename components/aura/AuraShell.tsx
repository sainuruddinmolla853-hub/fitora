'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import Link from 'next/link'
import type { UIMessage } from 'ai'
import type { AuraMode, AuraConversation } from '@/lib/aura/types'
import { getAuraCapabilities } from '@/lib/aura/capabilities'
import { generateConversationTitle } from '@/lib/aura/utils'
import AuraSidebar from './AuraSidebar'
import AuraChatFeed from './AuraChatFeed'
import AuraVoiceLauncher from './AuraVoiceLauncher'
import AuraLiveLauncher from './AuraLiveLauncher'
import { MenuIcon, ChevronLeftIcon } from './AuraIcons'

// ─────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────

/** Maximum recent messages sent to /api/chat for context. */
const MAX_CONTEXT_MESSAGES = 20

/** Creates a UIMessage object for local display state. */
function makeUIMessage(
  role: 'user' | 'assistant',
  text: string
): UIMessage {
  return {
    id: crypto.randomUUID(),
    role,
    parts: [{ type: 'text' as const, text }],
  }
}

/**
 * Converts persisted DB messages (from the API) into UIMessage objects
 * that AuraChatFeed / AuraMessage can render.
 */
function dbToUIMessage(
  msg: { id: string; role: string; content: string; created_at: string }
): UIMessage {
  return {
    id: msg.id,
    role: msg.role as 'user' | 'assistant',
    parts: [{ type: 'text' as const, text: msg.content }],
  }
}

/**
 * Builds the `messages` payload for the /api/chat route.
 * Takes the last N messages and maps them to the format the AI SDK expects.
 */
function buildChatPayload(
  messages: UIMessage[],
  limit: number = MAX_CONTEXT_MESSAGES
): Array<{ role: string; content: string }> {
  return messages.slice(-limit).map((m) => ({
    role: m.role,
    content:
      m.parts
        ?.map((p) => (p.type === 'text' ? p.text : ''))
        .join('') || '',
  })).filter((m) => m.content.trim().length > 0)
}

// ─────────────────────────────────────────────────────────────────────
// AuraShell — root orchestrator for the Aura Hub.
// ─────────────────────────────────────────────────────────────────────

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
export default function AuraShell({ firstName }: { displayName: string; firstName: string }) {
  // ─── State ───────────────────────────────────────────────────────
  const [mode, setMode] = useState<AuraMode>('stylist')
  const [conversations, setConversations] = useState<AuraConversation[]>([])
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<UIMessage[]>([])
  const [isLoadingConversations, setIsLoadingConversations] = useState(true)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSidebar, setShowSidebar] = useState(false)
  const [input, setInput] = useState('')

  // Launcher state
  const [showVoiceLauncher, setShowVoiceLauncher] = useState(false)
  const [showLiveLauncher, setShowLiveLauncher] = useState(false)

  // Capabilities (memoized to avoid re-reads)
  const capabilities = useMemo(() => getAuraCapabilities(), [])

  // Ref to track the current conversation id during async flows
  // (avoids stale closures when the user rapidly switches conversations)
  const activeConvRef = useRef<string | null>(null)

  // ─── Fetch conversations on mount ────────────────────────────────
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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchConversations()
  }, [fetchConversations])

  // ─── Load messages for a conversation ────────────────────────────
  const loadMessages = useCallback(async (conversationId: string) => {
    setIsLoadingMessages(true)
    setError(null)

    try {
      const res = await fetch(
        `/api/aura/conversations/${conversationId}/messages`
      )

      if (!res.ok) {
        setError('Aura is having trouble loading your memory. Try refreshing.')
        return
      }

      const data = await res.json()
      const fetched: UIMessage[] = (data.messages || []).map(dbToUIMessage)

      // Only apply if the user hasn't switched away during the fetch
      if (activeConvRef.current === conversationId) {
        setMessages(fetched)
      }
    } catch {
      if (activeConvRef.current === conversationId) {
        setError('Aura is having trouble loading your memory. Try refreshing.')
      }
    } finally {
      if (activeConvRef.current === conversationId) {
        setIsLoadingMessages(false)
      }
    }
  }, [])

  // ─── Select a conversation ───────────────────────────────────────
  const handleSelectConversation = useCallback(
    (id: string) => {
      setCurrentConversationId(id)
      activeConvRef.current = id
      setMessages([])
      setInput('')
      setError(null)
      setShowSidebar(false)

      const conversation = conversations.find((c) => c.id === id)
      if (conversation) {
        setMode(conversation.mode)
      }

      loadMessages(id)
    },
    [conversations, loadMessages]
  )

  // ─── New Chat ────────────────────────────────────────────────────
  const handleNewChat = useCallback(() => {
    setCurrentConversationId(null)
    activeConvRef.current = null
    setMessages([])
    setInput('')
    setError(null)
    setShowSidebar(false)
  }, [])

  // ─── Mode shortcut ──────────────────────────────────────────────
  const handleModeShortcut = useCallback(
    (newMode: AuraMode) => {
      setMode(newMode)
      handleNewChat()
    },
    [handleNewChat]
  )

  // ─── Prompt select (fill composer) ──────────────────────────────
  const handlePromptSelect = useCallback((text: string) => {
    setInput(text)
  }, [])

  // ─── Save a message to the database ─────────────────────────────
  const persistMessage = useCallback(
    async (
      conversationId: string,
      role: 'user' | 'assistant',
      content: string
    ): Promise<boolean> => {
      try {
        const res = await fetch(
          `/api/aura/conversations/${conversationId}/messages`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role, content }),
          }
        )
        return res.ok
      } catch {
        return false
      }
    },
    []
  )

  // ─── Create a new conversation ──────────────────────────────────
  const createConversation = useCallback(
    async (title: string): Promise<string | null> => {
      try {
        const res = await fetch('/api/aura/conversations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, mode }),
        })

        if (!res.ok) return null

        const data = await res.json()
        const conv: AuraConversation = data.conversation

        // Prepend to sidebar
        setConversations((prev) => [conv, ...prev])

        return conv.id
      } catch {
        return null
      }
    },
    [mode]
  )

  // ─── Stream Aura response from /api/chat ────────────────────────
  const streamAuraResponse = useCallback(
    async (
      chatMessages: Array<{ role: string; content: string }>,
      conversationId: string
    ): Promise<string | null> => {
      const assistantId = crypto.randomUUID()
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: chatMessages }),
        })

        if (!res.ok || !res.body) throw new Error('Fetch failed')

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let fullText = ''

        if (activeConvRef.current === conversationId) {
          const assistantMsg: UIMessage = {
            id: assistantId,
            role: 'assistant',
            parts: [{ type: 'text' as const, text: '' }],
          }
          setMessages((prev) => [...prev, assistantMsg])
        }

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value, { stream: true })
          fullText += chunk

          if (activeConvRef.current === conversationId) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      parts: [{ type: 'text' as const, text: fullText }],
                    }
                  : m
              )
            )
          }
        }
        fullText += decoder.decode()

        if (activeConvRef.current === conversationId) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    parts: [{ type: 'text' as const, text: fullText }],
                  }
                : m
            )
          )
        }

        const trimmedText = fullText.trim()
        if (!trimmedText) throw new Error('Empty response')

        return trimmedText
      } catch {
        if (activeConvRef.current === conversationId) {
          setMessages((prev) => prev.filter((m) => m.id !== assistantId))
        }
        return null
      }
    },
    []
  )

  const handleSend = useCallback(async () => {
    const originalInput = input.trim()
    if (!originalInput || isSending) return

    setInput('')
    setIsSending(true)
    setError(null)

    let convId = currentConversationId

    try {
      // 1. If no conversation, create one
      if (!convId) {
        const title = generateConversationTitle(originalInput)
        convId = await createConversation(title)

        if (!convId) {
          setError('Aura\'s memory system is currently unresponsive. Your conversation may not be saved.')
          setInput(originalInput)
          return
        }

        setCurrentConversationId(convId)
        activeConvRef.current = convId
      }

      // 2. Optimistically add user message to display
      const userMsg = makeUIMessage('user', originalInput)
      setMessages((prev) => [...prev, userMsg])

      // 3. Persist user message
      const userSaved = await persistMessage(convId, 'user', originalInput)
      if (!userSaved) {
        setError('Aura\'s memory system is currently unresponsive. Your conversation may not be saved.')
        setInput(originalInput)
        setMessages((prev) => prev.slice(0, -1))
        return
      }

      // 4. Build context payload and stream Aura response
      const contextMessages = buildChatPayload([
        ...messages,
        userMsg,
      ])

      const assistantText = await streamAuraResponse(contextMessages, convId)

      if (!assistantText) {
        setError('Aura\'s intelligence providers are currently busy or unavailable. Please try again in a moment.')
        return
      }

      // 5. Persist assistant message
      const assistantSaved = await persistMessage(convId, 'assistant', assistantText)
      if (!assistantSaved) {
        // Non-blocking — the response is still displayed
        setError('Aura could not save the response. It may not persist.')
      } else {
        // Update sidebar order locally
        setConversations((prev) => {
          const activeIndex = prev.findIndex((c) => c.id === convId)
          if (activeIndex > -1) {
            const updatedConv = { ...prev[activeIndex], updated_at: new Date().toISOString() }
            const newArray = [...prev]
            newArray.splice(activeIndex, 1)
            return [updatedConv, ...newArray]
          }
          return prev
        })
      }
    } catch {
      setError('Aura\'s intelligence providers are currently busy or unavailable. Please try again in a moment.')
    } finally {
      setIsSending(false)
    }
  }, [
    input,
    isSending,
    currentConversationId,
    messages,
    createConversation,
    persistMessage,
    streamAuraResponse,
  ])
  // ─── Derived state ──────────────────────────────────────────────
  const activeConversation = conversations.find(
    (c) => c.id === currentConversationId
  )
  const conversationTitle = activeConversation?.title || 'New Aura Chat'

  // ─── Render ─────────────────────────────────────────────────────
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

        <Link href="/profile" className="flex-shrink-0 cursor-pointer transition-opacity hover:opacity-80">
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: '32px',
              height: '32px',
              background: 'rgba(202, 138, 4, 0.1)',
              border: '1px solid rgba(202, 138, 4, 0.2)',
              color: 'rgba(202, 138, 4, 0.8)',
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              textTransform: 'uppercase',
            }}
          >
            {firstName.charAt(0) || 'U'}
          </div>
        </Link>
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
            activeConversationId={currentConversationId}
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
            isLoading={isSending}
            isLoadingMessages={isLoadingMessages}
            mode={mode}
            conversationTitle={conversationTitle}
            onInputChange={setInput}
            onSend={handleSend}
            onPromptSelect={handlePromptSelect}
            firstName={firstName}
            error={error}
            onDismissError={() => setError(null)}
            capabilities={capabilities}
            onOpenVoice={() => setShowVoiceLauncher(true)}
            onOpenLive={() => setShowLiveLauncher(true)}
          />
        </main>
      </div>

      {/* ── Launchers (portaled above everything) ── */}
      <AuraVoiceLauncher
        isOpen={showVoiceLauncher}
        onClose={() => setShowVoiceLauncher(false)}
        voiceAvailable={capabilities.voiceAvailable}
      />
      <AuraLiveLauncher
        isOpen={showLiveLauncher}
        onClose={() => setShowLiveLauncher(false)}
        videoAvailable={capabilities.videoAvailable}
      />
    </div>
  )
}