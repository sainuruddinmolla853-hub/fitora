'use client';

import { useChat } from '@ai-sdk/react';
import { type UIMessage as Message, DefaultChatTransport } from 'ai';
import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

/**
 * AURA Stylist Interface
 * 
 * Redesigned for Fitora's Fashion Intelligence OS.
 * Emphasizes Swiss minimal design, Liquid Glass aesthetics, and typography-first hierarchy.
 */
export default function Chat() {
  // Maintaining original hook logic to ensure API compatibility
  const { messages, status, sendMessage } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  
  const [input, setInput] = useState('');
  const isLoading = status !== 'ready';

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage({ text: input });
      setInput('');
    }
  };
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive with a slight delay for smooth feeling
  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [messages, isLoading]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--brand-1)] selection:text-[#0C0A09]">
      {/* Ambient glowing backgrounds */}
      <div className="ambient-bg -z-10" />

      {/* Luxury Minimal Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--stroke-soft)] bg-[rgba(12,10,9,0.65)] backdrop-blur-xl">
        <div className="section-shell h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Link href="/" className="flex items-center gap-2 group">
                <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[var(--brand-1)] to-[var(--brand-2)] opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="font-serif text-lg tracking-widest text-[var(--text-muted)] group-hover:text-white transition-colors">FITORA</span>
             </Link>
          </div>
          <div className="flex flex-col items-end">
            <h1 className="text-sm font-semibold tracking-[0.2em] uppercase text-white">AURA</h1>
            <p className="text-[10px] tracking-widest text-[var(--brand-1)]">Intelligence Active</p>
          </div>
        </div>
      </header>

      {/* Intelligence Feed */}
      <main className="flex-1 overflow-y-auto pb-40 pt-10 scroll-smooth">
        <div className="section-shell max-w-3xl flex flex-col space-y-12">
          
          {messages.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full border border-[var(--stroke-soft)] bg-[var(--surface-1)] shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(202,138,4,0.05)] flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand-1)] to-transparent opacity-20 animate-[pulse_4s_ease-in-out_infinite]" />
                 <span className="font-serif italic text-2xl text-[var(--brand-1)] z-10">A</span>
              </div>
              <div className="space-y-3">
                <h2 className="display-title text-4xl sm:text-5xl">How can I style you?</h2>
                <p className="text-[var(--text-muted)] max-w-md mx-auto text-sm sm:text-base leading-relaxed tracking-wide">
                  Describe an occasion, ask for wardrobe insights, or let me build a look based on your StyleDNA.
                </p>
              </div>
            </motion.div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((m: Message, idx) => (
              <motion.div 
                key={m.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className={`flex flex-col w-full ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                {m.role === 'user' ? (
                  // User Message: Swiss structured, minimal box
                  <div className="max-w-[80%] md:max-w-[70%]">
                    <p className="eyebrow mb-2 text-right opacity-60">You</p>
                    <div className="glass-panel px-6 py-4 rounded-2xl rounded-tr-sm bg-white/5 border-white/10 text-sm sm:text-base font-medium leading-relaxed tracking-wide">
                      {m.parts.map((part, index) => part.type === 'text' ? <span key={index}>{part.text}</span> : null)}
                    </div>
                  </div>
                ) : (
                  // AURA Message: Typographic, embedded in the page, no bubble
                  <div className="max-w-[90%] md:max-w-[80%]">
                    <p className="eyebrow mb-3 text-[var(--brand-1)] flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-1)] animate-pulse" />
                       AURA
                    </p>
                    <div className="text-base sm:text-lg text-white/95 leading-[1.8] font-light tracking-wide space-y-4">
                      {m.parts.map((part, index) => {
                        if (part.type === 'text') {
                          // Cleanly render text, respecting paragraphs
                          return (
                            <div key={index} className="space-y-4">
                              {part.text.split('\n\n').map((paragraph, pIdx) => (
                                <p key={pIdx}>{paragraph}</p>
                              ))}
                            </div>
                          );
                        }
                        
                        if (part.type.startsWith('tool-')) {
                          const toolName = part.type.slice(5);
                          // Tool calls shown as elegant "thinking" states instead of raw code
                          const isWardrobe = toolName === 'search_wardrobe';
                          const isDNA = toolName === 'get_style_dna';
                          
                          return (
                            <motion.div 
                              key={index}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="my-6 p-5 glass-panel bg-white/[0.02] border-white/[0.05] rounded-xl flex flex-col gap-2"
                            >
                              <div className="flex items-center gap-3">
                                <div className="relative flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--brand-1)] opacity-40"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--brand-1)] opacity-80"></span>
                                </div>
                                <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-1)]">
                                  {isWardrobe ? 'Scanning Digital Wardrobe' : isDNA ? 'Analyzing StyleDNA' : 'Accessing Intelligence'}
                                </span>
                              </div>
                            </motion.div>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {/* Breathing Loading State */}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-[80%]"
            >
              <p className="eyebrow mb-3 text-[var(--text-muted)] flex items-center gap-2">
                 <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                 AURA
              </p>
              <div className="flex gap-2 items-center py-2">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-[var(--brand-1)]"
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                  className="w-1.5 h-1.5 rounded-full bg-[var(--brand-1)]"
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  className="w-1.5 h-1.5 rounded-full bg-[var(--brand-1)]"
                />
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </main>

      {/* Floating Glass Input */}
      <div className="fixed bottom-0 inset-x-0 pb-8 pt-20 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent z-30 pointer-events-none">
        <div className="section-shell max-w-3xl pointer-events-auto">
          <form 
            onSubmit={handleSubmit} 
            className="relative flex items-end gap-3 glass-panel p-2 rounded-2xl sm:rounded-[2rem] bg-white/[0.03] hover:bg-white/[0.05] transition-colors focus-within:bg-white/[0.06] focus-within:border-white/20 focus-within:shadow-lg focus-within:shadow-[var(--brand-1)]/10"
          >
            <textarea
              value={input}
              onChange={handleInputChange}
              placeholder="Ask AURA..."
              className="w-full resize-none bg-transparent px-5 py-4 text-base sm:text-lg text-white placeholder:text-[var(--text-muted)] focus:outline-none min-h-[60px] max-h-[200px] font-light tracking-wide"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (input.trim() && !isLoading) {
                    const form = e.currentTarget.form;
                    if (form) form.requestSubmit();
                  }
                }
              }}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="mb-1 mr-1 flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl sm:rounded-2xl glass-button disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed text-black transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
          <div className="mt-4 text-center">
             <p className="text-[10px] tracking-widest uppercase text-white/30">AURA AI • Intelligence Protocol V1</p>
          </div>
        </div>
      </div>
    </div>
  );
}
