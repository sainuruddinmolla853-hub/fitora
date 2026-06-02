-- Migration: 00020_create_ai_conversations
-- Description: Persisted memory for AURA AI Stylist
-- CTO ARCHITECTURE NOTE: Chat must be persisted. A luxury stylist remembers previous interactions.

CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT DEFAULT 'Styling Session',
  context_tags TEXT[] DEFAULT '{}', -- e.g., ['wedding', 'summer', 'formal']
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ai_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES public.ai_conversations(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL, -- Redundant but required for strict RLS
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system', 'tool')),
  content TEXT,
  tool_calls JSONB,     -- Storing raw tool invocations
  tool_results JSONB,   -- Storing the results of the tool execution
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for fast chat history retrieval
CREATE INDEX IF NOT EXISTS idx_ai_messages_conversation_id ON public.ai_messages(conversation_id);

-- Enable RLS
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can CRUD their own conversations" ON public.ai_conversations
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD their own messages" ON public.ai_messages
  FOR ALL USING (auth.uid() = user_id);
