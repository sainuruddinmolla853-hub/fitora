-- Migration: 00013_create_ai_feedback
-- Description: User feedback on AI recommendations — critical for RAG and model improvement
-- Status: Data collection starts in MVP; ML usage starts in Phase 7
-- Dependencies: profiles, products, outfits, try_on_sessions

CREATE TABLE IF NOT EXISTS public.ai_feedback (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,

  -- What type of AI output the user is rating
  recommendation_type TEXT NOT NULL,
  -- 'outfit', 'product', 'try_on', 'style_dna', 'chat_response'

  -- The specific recommendation being rated
  reference_id        UUID NOT NULL,
  -- Could be outfit_id, product_id, try_on_id, style_dna_id

  -- User rating (thumbs up/down + optional numeric score)
  thumbs_up           BOOLEAN,
  score               INTEGER CHECK (score BETWEEN 1 AND 5),

  -- Optional text feedback
  feedback_text       TEXT,

  -- AI model that generated this recommendation (for A/B testing)
  ai_model            TEXT DEFAULT 'fitora-style-dna-v1',
  ai_provider         TEXT DEFAULT 'openai',

  -- For RAG: store the prompt context (anonymized) that led to this recommendation
  -- This enables debugging why a recommendation was made
  prompt_context      JSONB DEFAULT '{}',

  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Index for quick lookup of feedback per recommendation
CREATE INDEX IF NOT EXISTS idx_ai_feedback_user_id
  ON public.ai_feedback(user_id);

CREATE INDEX IF NOT EXISTS idx_ai_feedback_reference
  ON public.ai_feedback(reference_id);

ALTER TABLE public.ai_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can create and view their own AI feedback" ON public.ai_feedback
  FOR ALL USING (auth.uid() = user_id);
