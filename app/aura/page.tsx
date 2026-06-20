'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// --- ICONS (Inline SVG for zero-dependency portability) ---
const MicIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" x2="12" y1="19" y2="22" />
  </svg>
);

const CameraIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

// --- MAIN PAGE COMPONENT ---
export default function AuraHub() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isLoading = status !== 'ready';

  const handleLocalSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    sendMessage({ text: trimmedInput });
    setInput('');
  };

  // Mock User Data for Intelligence Overview
  const userData = {
    name: 'Eleanor',
    confidenceScore: 92,
    confidenceTrend: '+4',
    styleDNA: 'Minimalist Edge',
    weather: '62° & Overcast',
  };

  const quickActions = [
    { id: 'daily', label: 'Style my day', query: 'What should I wear today based on the weather and my wardrobe?' },
    { id: 'scan', label: 'Scan garment', query: 'I want to upload a photo of a new item to see if it fits my StyleDNA.' },
    { id: 'event', label: 'Upcoming event', query: 'I have a dinner date on Friday. Build a look for me.' },
  ];

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050505] text-[#FBFBFB] selection:bg-[#CA8A04] selection:text-[#050505] overflow-hidden">
      
      {/* 1. AMBIENT BACKGROUND (Liquid Glass & Lighting) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.15, 0.25, 0.15],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle,rgba(202,138,4,0.4)_0%,transparent_60%)] blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] -right-[20%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.3)_0%,transparent_60%)] blur-[120px]"
        />
        {/* Noise overlay for premium texture */}
        <div className="absolute inset-0 opacity-[0.015] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* 2. MINIMALIST HEADER */}
      <header className="relative z-40 w-full pt-8 pb-4 px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#CA8A04] shadow-[0_0_10px_rgba(202,138,4,0.8)]" />
          <span className="font-serif text-sm tracking-[0.25em] text-white/50 group-hover:text-white transition-colors duration-500">FITORA</span>
        </Link>
        <div className="flex flex-col items-end">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#CA8A04]">Aura Active</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">{userData.weather}</span>
        </div>
      </header>

      {/* 3. MAIN CANVAS (Dashboard vs. Chat Feed) */}
      <main className="relative z-10 flex-1 flex flex-col w-full max-w-4xl mx-auto px-6 md:px-12 pb-40">
        
        <AnimatePresence mode="wait">
          {messages.length === 0 ? (
            
            // --- IDLE STATE: INTELLIGENCE DASHBOARD ---
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(10px)', y: -20, transition: { duration: 0.3 } }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="flex-1 flex flex-col justify-center py-12"
            >
              {/* Greeting */}
              <div className="mb-16">
                <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[0.95] text-white/90">
                  Good evening,<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FDE047] to-[#CA8A04]">
                    {userData.name}.
                  </span>
                </h1>
              </div>

              {/* Biometric/Intelligence Overview */}
              <div className="grid grid-cols-2 gap-4 md:gap-6 mb-12">
                {/* Confidence Score */}
                <div className="relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/[0.05] p-6 backdrop-blur-2xl">
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Style Confidence</p>
                  <div className="flex items-end gap-3">
                    <span className="font-serif text-6xl md:text-7xl leading-none">{userData.confidenceScore}</span>
                    <span className="font-mono text-sm text-[#CA8A04] mb-2">{userData.confidenceTrend}</span>
                  </div>
                  <div className="mt-6 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${userData.confidenceScore}%` }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#CA8A04] to-[#FDE047]" 
                    />
                  </div>
                </div>

                {/* StyleDNA */}
                <div className="relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/[0.05] p-6 backdrop-blur-2xl flex flex-col justify-between">
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Active StyleDNA</p>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-white/90 leading-tight mb-2">
                      {userData.styleDNA}
                    </h3>
                    <p className="font-sans text-xs md:text-sm font-light text-white/50 leading-relaxed">
                      Optimized for cooler temperatures and evening engagements.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">Suggested Directives</p>
                <div className="flex flex-wrap gap-3">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => setInput(action.query)}
                      className="group relative px-6 py-3 rounded-full bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-300 backdrop-blur-md flex items-center gap-2"
                    >
                      <SparkleIcon />
                      <span className="font-sans text-sm font-light tracking-wide text-white/80 group-hover:text-white transition-colors">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

          ) : (
            
            // --- ACTIVE STATE: THE INTELLIGENCE FEED (NO BUBBLES) ---
            <motion.div 
              key="feed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col pt-8 space-y-16"
            >
              {messages.map((m, idx) => (
                <motion.div 
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  className={`w-full ${m.role === 'user' ? 'pl-12 md:pl-24' : 'pr-12 md:pr-24'}`}
                >
                  {m.role === 'user' ? (
                    // User Input (Editorial, right-aligned)
                    <div className="flex flex-col items-end text-right">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/30 mb-3">You</span>
                      <p className="font-serif text-2xl md:text-3xl leading-snug text-white/90">
                        {m.parts?.map((p: { type: string; text?: string }) =>
                          p.type === 'text' ? (p.text ?? '') : ''
                        ).join('')}
                      </p>
                    </div>
                  ) : (
                    // AURA Output (Swiss Typography, left-aligned)
                    <div className="flex flex-col items-start">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#CA8A04] mb-4 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#CA8A04] shadow-[0_0_8px_#CA8A04] animate-pulse" />
                        AURA
                      </span>
                      <div className="font-sans font-light text-base md:text-lg leading-[1.8] tracking-wide text-white/80 space-y-6">
                        {m.parts?.map((part: { type: string; text?: string }, i: number) => {
                          if (part.type === 'text') {
                            const text = part.text ?? '';

                            if (!text) return null;

                            return (
                              <div key={i} className="space-y-6">
                                {text.split('\n\n').map((paragraph: string, pIdx: number) => (
                                  <p key={pIdx}>{paragraph}</p>
                                ))}
                              </div>
                            );
                          }
                          return (
                            <div key={i} className="text-xs text-[#CA8A04]/50 font-mono flex items-center gap-2 border border-white/10 rounded-full px-3 py-1 bg-white/5 inline-flex mt-2">
                              <SparkleIcon /> [Tool Action]
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Breathing state while waiting for AURA */}
              {isLoading && messages[messages.length - 1]?.role === 'user' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-start pr-12 md:pr-24"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#CA8A04]/50 mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#CA8A04]/50" />
                    Synthesizing
                  </span>
                  <div className="h-6 overflow-hidden flex items-center">
                    <motion.div 
                      className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#CA8A04] to-transparent"
                      animate={{ x: [-150, 150] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} className="h-10" />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. MULTIMODAL INPUT CONSOLE (The Glass Pill) */}
      <div className="fixed bottom-0 inset-x-0 z-50 p-6 md:p-8 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent pointer-events-none flex justify-center">
        <div className="w-full max-w-2xl pointer-events-auto">
          <form 
            onSubmit={handleLocalSubmit}
            className="relative flex items-center gap-2 p-2 rounded-[2rem] bg-white/[0.04] backdrop-blur-3xl border border-white/[0.08] shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:bg-white/[0.06] focus-within:border-white/[0.15] focus-within:shadow-[0_20px_60px_rgba(202,138,4,0.1)]"
          >
            {/* Camera / Lens Input */}
            <button type="button" title="Open camera" aria-label="Open camera" className="p-3 text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/5">
              <CameraIcon />
            </button>

            {/* Expanding Text Area */}
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AURA..."
              className="flex-1 bg-transparent border-none outline-none font-sans font-light text-base md:text-lg text-white placeholder:text-white/30 resize-none max-h-[120px] py-3 px-2 leading-relaxed"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleLocalSubmit();
                }
              }}
            />

            {/* Dynamic Submit / Voice Button */}
            <AnimatePresence mode="popLayout">
              {input.trim().length > 0 ? (
                <motion.button
                  key="send"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  type="submit"
                  disabled={isLoading}
                  className="p-4 rounded-full bg-gradient-to-r from-[#CA8A04] to-[#FDE047] text-[#050505] shadow-[0_0_20px_rgba(202,138,4,0.3)] disabled:opacity-50 disabled:grayscale transition-all"
                >
                  <SendIcon />
                </motion.button>
              ) : (
                <motion.button
                  key="voice"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  type="button"
                  onClick={() => setIsListening(!isListening)}
                  className={`p-4 rounded-full transition-all duration-300 ${
                    isListening 
                    ? 'bg-white text-[#050505] shadow-[0_0_30px_rgba(255,255,255,0.4)] animate-pulse' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  <MicIcon />
                </motion.button>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>

    </div>
  );
}
