'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useRef, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export default function StylistPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('fitora-theme') === 'light' ? 'light' : 'dark'
  })
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm your personal AI stylist. Tell me about an occasion, piece you're considering, or just ask for outfit ideas. I'm here to help!",
      timestamp: new Date().toISOString(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem('fitora-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const themeFrame =
    theme === 'dark'
      ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.15),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.15),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)] text-white'
      : 'bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.15),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.2),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)] text-slate-900'

  const cardBg =
    theme === 'dark'
      ? 'bg-white/5 border-white/15'
      : 'bg-white/95 border-slate-300/80'

  const muted = theme === 'dark' ? 'text-slate-400' : 'text-slate-500'

  const userBubble =
    theme === 'dark'
      ? 'bg-gradient-to-r from-[#CA8A04] to-[#FACC15] text-slate-950'
      : 'bg-gradient-to-r from-[#CA8A04] to-[#FACC15] text-slate-950'

  const assistantBubble =
    theme === 'dark'
      ? 'bg-white/8 border border-white/15 text-slate-100'
      : 'bg-white border border-slate-300 text-slate-800'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great question! For that occasion, I'd suggest a tailored blazer with dark denim. It strikes the perfect balance between smart and casual.",
        "I love that piece! You could style it with neutral trousers and a statement watch for a polished look.",
        "Looking at your style profile, a monochrome palette would really suit you. Try pairing a black turtleneck with charcoal chinos.",
        "Great choice! To make it more interesting, consider adding a textured scarf or a bold belt. Accessories can transform any outfit.",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: randomResponse,
          timestamp: new Date().toISOString(),
        },
      ])
      setIsLoading(false)
    }, 1500)
  }

  const quickPrompts = [
    "What should I wear to a job interview?",
    "Suggest a date night outfit",
    "How do I style a leather jacket?",
    "What colors suit fair skin?",
  ]

  return (
    <main className={`min-h-screen ${themeFrame}`}>
      <AppNav />
      <div className="mx-auto flex h-[calc(100vh-4rem)] w-full max-w-3xl flex-col px-4 pb-4 pt-6">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Your AI Stylist</h1>
          <p className={`text-sm ${muted}`}>Ask anything about fashion, outfits, or style</p>
        </div>

        {/* Messages area */}
        <div className={`flex-1 overflow-y-auto rounded-2xl border p-4 ${cardBg}`}>
          {messages.map((message) => (
            <div key={message.id} className={`mb-4 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.role === 'user' ? userBubble : assistantBubble
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="mb-4 flex justify-start">
              <div className={`flex items-center gap-2 rounded-2xl border px-4 py-3 ${cardBg}`}>
                <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0.1s]" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0.2s]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        {messages.length < 3 && !isLoading && (
          <div className="mt-3 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => { setInput(prompt) }}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  theme === 'dark'
                    ? 'border-white/20 hover:bg-white/10'
                    : 'border-slate-300 hover:bg-slate-50'
                }`}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your stylist anything..."
            className={`h-12 flex-1 rounded-full border px-5 text-sm outline-none ${
              theme === 'dark'
                ? 'border-white/20 bg-white/8 text-white placeholder:text-slate-400'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400'
            }`}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-12 items-center rounded-full bg-gradient-to-r from-[#CA8A04] to-[#FACC15] px-6 text-sm font-bold text-slate-950 transition hover:shadow-[0_0_20px_rgba(202,138,4,0.4)] disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  )
}
