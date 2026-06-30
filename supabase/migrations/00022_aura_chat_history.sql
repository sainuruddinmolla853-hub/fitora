-- Migration: 00022_aura_chat_history
-- Description: Aura Hub V1 conversation and message persistence
-- Separate from legacy ai_conversations/ai_messages (migration 00020)

-- ── Conversations ─────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.aura_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT DEFAULT 'New Aura Chat',
  mode TEXT DEFAULT 'stylist',
  summary TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_aura_conversations_user_updated
  ON public.aura_conversations(user_id, updated_at DESC);

-- ── Messages ──────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.aura_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES public.aura_conversations(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_aura_messages_conversation_created
  ON public.aura_messages(conversation_id, created_at ASC);

-- ── RLS ───────────────────────────────────────────────────────────────

ALTER TABLE public.aura_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aura_messages ENABLE ROW LEVEL SECURITY;

-- Conversations: users can only access their own

CREATE POLICY "aura_conversations_select_own"
  ON public.aura_conversations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "aura_conversations_insert_own"
  ON public.aura_conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "aura_conversations_update_own"
  ON public.aura_conversations FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "aura_conversations_delete_own"
  ON public.aura_conversations FOR DELETE
  USING (auth.uid() = user_id);

-- Messages: users can only access their own

CREATE POLICY "aura_messages_select_own"
  ON public.aura_messages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "aura_messages_insert_own"
  ON public.aura_messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "aura_messages_delete_own"
  ON public.aura_messages FOR DELETE
  USING (auth.uid() = user_id);
