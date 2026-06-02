-- Migration: 00014_create_camera_analyses
-- Description: Future camera intelligence — real-time fashion analysis from camera input
-- Status: NOT BUILT IN MVP — schema reserved for Phase 9 camera/AR features
-- Dependencies: profiles, products

CREATE TABLE IF NOT EXISTS public.camera_analyses (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,

  -- Input: video frame or uploaded image from camera
  input_image_url     TEXT,
  input_video_url     TEXT,

  -- AI-detected fashion items in the frame
  detected_items      JSONB DEFAULT '{}',
  -- [{type: "top", brand: "Zara", color: "navy", confidence: 0.94}, ...]

  -- Generated outfit suggestions based on detected items
  recommendations     JSONB DEFAULT '{}',
  -- [{outfit_id: "...", score: 0.87, description: "..."}, ...]

  -- AI model used for vision analysis
  ai_model            TEXT DEFAULT 'fitora-vision-v1',
  ai_provider         TEXT DEFAULT 'openai',

  -- Processing metadata
  confidence_score    DOUBLE PRECISION,
  latency_ms          INTEGER,

  created_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_camera_analyses_user_id
  ON public.camera_analyses(user_id);

ALTER TABLE public.camera_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own camera analyses" ON public.camera_analyses
  FOR ALL USING (auth.uid() = user_id);
