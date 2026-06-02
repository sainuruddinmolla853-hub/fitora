-- Migration: 00011_create_social_tables
-- Description: Social layer migration stubs (Phase 7+)
-- Status: NOT BUILT IN MVP — schema reserved for post-MVP community features
-- Dependencies: profiles, outfits, try_on_sessions

-- ═════════════════════════════════════════════════════
-- social_posts (feed content)
-- ═════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.social_posts (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  post_type           TEXT DEFAULT 'outfit',
  -- 'outfit', 'try_on', 'styling_tip'
  content             TEXT,                         -- Optional caption
  media_urls          TEXT[],                         -- Uploaded images/videos
  outfit_id           UUID REFERENCES public.outfits(id) ON DELETE SET NULL,
  try_on_id           UUID REFERENCES public.try_on_sessions(id) ON DELETE SET NULL,
  likes_count         INTEGER DEFAULT 0,
  comments_count      INTEGER DEFAULT 0,
  is_featured         BOOLEAN DEFAULT FALSE,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ═════════════════════════════════════════════════════
-- follows (social graph)
-- ═════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.follows (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  following_id        UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (follower_id, following_id)
);

-- ═════════════════════════════════════════════════════
-- comments (on social_posts)
-- ═════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.comments (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id             UUID REFERENCES public.social_posts(id) ON DELETE CASCADE,
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  content             TEXT NOT NULL,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ═════════════════════════════════════════════════════
-- likes (explicit table for analytics and undo)
-- ═════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.likes (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id             UUID REFERENCES public.social_posts(id) ON DELETE CASCADE,
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (post_id, user_id)
);

-- ═════════════════════════════════════════════════════
-- collections (saved items grouped by user-defined collection)
-- ═════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.collections (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name                TEXT NOT NULL,
  description         TEXT,
  cover_image_url     TEXT,
  is_public           BOOLEAN DEFAULT FALSE,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.collection_items (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id       UUID REFERENCES public.collections(id) ON DELETE CASCADE,
  item_type           TEXT NOT NULL,
  -- 'product', 'outfit', 'post'
  item_id             UUID NOT NULL,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (collection_id, item_type, item_id)
);
