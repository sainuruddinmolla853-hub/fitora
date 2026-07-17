-- Migration: 00023_wardrobe_bootstrap_lite
-- Purpose: Add Stage 0B manual wardrobe bootstrap fields to the canonical
-- public.wardrobe_items table without creating a second source of truth.
-- Rollback notes: dropping these additive columns would remove Stage 0B
-- metadata. Existing legacy wardrobe rows are preserved by this migration.

ALTER TABLE public.wardrobe_items
  ALTER COLUMN image_url DROP NOT NULL;

ALTER TABLE public.wardrobe_items
  ADD COLUMN IF NOT EXISTS secondary_colors TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS occasions TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS status TEXT,
  ADD COLUMN IF NOT EXISTS source TEXT,
  ADD COLUMN IF NOT EXISTS verification_status TEXT,
  ADD COLUMN IF NOT EXISTS notes TEXT,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Backfill legacy records safely
UPDATE public.wardrobe_items
SET secondary_colors = '{}'
WHERE secondary_colors IS NULL;

UPDATE public.wardrobe_items
SET occasions = '{}'
WHERE occasions IS NULL;

UPDATE public.wardrobe_items
SET status = 'available'
WHERE status IS NULL;

UPDATE public.wardrobe_items
SET source = 'legacy'
WHERE source IS NULL;

UPDATE public.wardrobe_items
SET verification_status = 'unverified'
WHERE verification_status IS NULL;

UPDATE public.wardrobe_items
SET updated_at = NOW()
WHERE updated_at IS NULL;

-- Enforce non-null
ALTER TABLE public.wardrobe_items
  ALTER COLUMN secondary_colors SET NOT NULL,
  ALTER COLUMN occasions SET NOT NULL,
  ALTER COLUMN status SET NOT NULL,
  ALTER COLUMN source SET NOT NULL,
  ALTER COLUMN verification_status SET NOT NULL,
  ALTER COLUMN updated_at SET DEFAULT NOW(),
  ALTER COLUMN updated_at SET NOT NULL;

-- Apply constraints
ALTER TABLE public.wardrobe_items
  DROP CONSTRAINT IF EXISTS wardrobe_items_status_check,
  DROP CONSTRAINT IF EXISTS wardrobe_items_source_check,
  DROP CONSTRAINT IF EXISTS wardrobe_items_verification_status_check;

ALTER TABLE public.wardrobe_items
  ADD CONSTRAINT wardrobe_items_status_check
    CHECK (status IN ('available', 'laundry', 'archived')),
  ADD CONSTRAINT wardrobe_items_source_check
    CHECK (source IN ('manual', 'aura_attachment', 'legacy')),
  ADD CONSTRAINT wardrobe_items_verification_status_check
    CHECK (verification_status IN ('user_confirmed', 'unverified'));

CREATE INDEX IF NOT EXISTS idx_wardrobe_items_user_id
  ON public.wardrobe_items(user_id);

CREATE INDEX IF NOT EXISTS idx_wardrobe_items_user_status
  ON public.wardrobe_items(user_id, status);

CREATE INDEX IF NOT EXISTS idx_wardrobe_items_user_category
  ON public.wardrobe_items(user_id, category);

CREATE INDEX IF NOT EXISTS idx_wardrobe_items_user_updated_at
  ON public.wardrobe_items(user_id, updated_at DESC);

CREATE OR REPLACE FUNCTION public.touch_wardrobe_items_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS touch_wardrobe_items_updated_at ON public.wardrobe_items;
CREATE TRIGGER touch_wardrobe_items_updated_at
  BEFORE UPDATE ON public.wardrobe_items
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_wardrobe_items_updated_at();

DROP POLICY IF EXISTS "Users can update own wardrobe items" ON public.wardrobe_items;
DROP POLICY IF EXISTS "Users can update their own wardrobe items." ON public.wardrobe_items;
CREATE POLICY "Users can update own wardrobe items" ON public.wardrobe_items
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own wardrobe images" ON storage.objects;
CREATE POLICY "Users can delete own wardrobe images" ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'wardrobe-uploads'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
