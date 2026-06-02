'use client';

import { useChat } from '@ai-sdk/react';
import { type UIMessage as Message, DefaultChatTransport } from 'ai';
import { useRef, useEffect, useState } from 'react';

/**
 * AURA Stylist Interface
 * 
 * CTO NOTE: This client component connects to the `api/chat/route.ts` Edge function.
 * It uses Vercel AI SDK's `useChat` hook to automatically handle the streaming 
 * HTTP response, optimistic UI updates, and tool-call rendering.
 */
export default function Chat() {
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

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-4xl mx-auto bg-white dark:bg-stone-950">
      
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold font-serif text-stone-900 dark:text-stone-50">AURA</h1>
          <p className="text-xs text-stone-500">Your Luxury AI Stylist</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-4 text-center">
            <div className="w-16 h-16 bg-stone-100 dark:bg-stone-900 rounded-full flex items-center justify-center">
              {/* Placeholder for Sparkle Icon */}
              <span className="text-2xl">✨</span>
            </div>
            <h2 className="text-2xl font-serif text-stone-900 dark:text-stone-100">How can I style you today?</h2>
            <p className="text-stone-500 max-w-md">
              Ask me to build an outfit for an occasion, review your wardrobe, or give you advice based on your StyleDNA.
            </p>
          </div>
        ) : (
          messages.map((m: Message) => (
            <div 
              key={m.id} 
              className={`flex flex-col max-w-[85%] ${m.role === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
            >
              <div 
                className={`px-5 py-3.5 rounded-2xl ${
                  m.role === 'user' 
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-br-sm' 
                    : 'bg-stone-100 text-stone-900 dark:bg-stone-900 dark:text-stone-100 rounded-bl-sm border border-stone-200 dark:border-stone-800'
                }`}
              >
                {/* 
                  NOTE: In a production app, we would use react-markdown here to properly 
                  render bolding, lists, and links returned by Claude. 
                */}
                {m.parts.map((part, index) => {
                  if (part.type === 'text') {
                    return (
                      <p key={index} className="whitespace-pre-wrap leading-relaxed">
                        {part.text}
                      </p>
                    );
                  }
                  
                  if (part.type.startsWith('tool-')) {
                    const toolName = part.type.slice(5);
                    return (
                      <div key={index} className="mt-3 p-3 bg-white/50 dark:bg-black/20 rounded-xl border border-stone-200/50 dark:border-stone-800/50 text-xs text-stone-600 dark:text-stone-400">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="flex h-2 w-2 rounded-full bg-stone-400 animate-pulse"></span>
                          <span className="font-medium">AURA is searching...</span>
                        </div>
                        <code className="font-mono">{toolName}(...)</code>
                      </div>
                    );
                  }
                  
                  return null;
                })}
              </div>
            </div>
          ))
        )}
        
        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="self-start px-5 py-4 bg-stone-100 dark:bg-stone-900 rounded-2xl rounded-bl-sm border border-stone-200 dark:border-stone-800">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800">
        <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto flex items-end gap-2">
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder="E.g., I have a summer wedding next week. What should I wear from my wardrobe?"
            className="w-full resize-none rounded-2xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 px-4 py-3.5 pr-12 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 min-h-[56px] max-h-[200px]"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                // We have to synthesize a submit event since we're hijacking the enter key on a textarea
                const form = e.currentTarget.form;
                if (form) form.requestSubmit();
              }
            }}
          />
          <button 
            type="submit" 
            disabled={isLoading || !input.trim()}
            className="absolute right-2 bottom-2 p-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl hover:bg-stone-800 dark:hover:bg-stone-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {/* Placeholder for Send Icon */}
            <span>→</span>
          </button>
        </form>
      </div>
    </div>
  );
}
