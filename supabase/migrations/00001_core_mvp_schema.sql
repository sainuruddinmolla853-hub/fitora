-- 1. Profiles Table (Extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  is_onboarded BOOLEAN DEFAULT FALSE,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'seller', 'brand', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile." ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- 2. StyleDNA Table
CREATE TABLE IF NOT EXISTS public.style_dna (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  schema_version TEXT DEFAULT '1.0',
  
  -- Physical Intelligence
  height TEXT,
  weight TEXT,
  body_shape TEXT,
  skin_tone TEXT,
  
  -- Lifestyle & Economic
  lifestyle TEXT,
  budget TEXT,
  
  -- Psychological
  confidence_level INTEGER DEFAULT 50,
  personality TEXT,
  fashion_goals TEXT[],
  
  -- Style DNA Engine Output
  style_archetype_primary TEXT,
  style_archetype_secondary TEXT,
  fashion_risk_score INTEGER DEFAULT 50,
  
  -- Scores (0-100)
  visual_dna_score INTEGER,
  confidence_dna_score INTEGER,
  wardrobe_dna_score INTEGER,
  consistency_dna_score INTEGER,
  growth_potential_score INTEGER,
  master_dna_score INTEGER,
  
  -- JSON Blobs for AI expansion
  color_dna JSONB DEFAULT '{}',
  fit_dna JSONB DEFAULT '{}',
  wardrobe_inventory_dna JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id)
);

ALTER TABLE public.style_dna ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own StyleDNA." ON public.style_dna
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own StyleDNA." ON public.style_dna
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own StyleDNA." ON public.style_dna
  FOR UPDATE USING (auth.uid() = user_id);

-- 3. Wardrobe Items Table
CREATE TABLE IF NOT EXISTS public.wardrobe_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT NOT NULL,
  name TEXT,
  category TEXT,
  subcategory TEXT,
  color TEXT,
  material TEXT,
  brand TEXT,
  size TEXT,
  season TEXT[],
  style TEXT[],
  fit TEXT,
  is_favorite BOOLEAN DEFAULT FALSE,
  last_worn_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.wardrobe_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own wardrobe items." ON public.wardrobe_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own wardrobe items." ON public.wardrobe_items
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own wardrobe items." ON public.wardrobe_items
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own wardrobe items." ON public.wardrobe_items
  FOR DELETE USING (auth.uid() = user_id);

-- 4. Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT,
  subcategory TEXT,
  color TEXT,
  price DECIMAL,
  currency TEXT DEFAULT 'USD',
  image_url TEXT,
  description TEXT,
  style_dna_tags JSONB DEFAULT '{}', -- Used for ARI calculation
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone." ON public.products
  FOR SELECT USING (true);

-- 5. Automatic Profile Creation on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if trigger exists before creating it
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created') THEN
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
  END IF;
END $$;
