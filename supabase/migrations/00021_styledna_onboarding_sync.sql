-- 1. Add precise tracking to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS onboarding_step TEXT DEFAULT 'PENDING_DNA' 
CHECK (onboarding_step IN ('PENDING_DNA', 'PENDING_WARDROBE', 'COMPLETED'));

-- 2. Function to update Auth JWT automatically
CREATE OR REPLACE FUNCTION public.sync_onboarding_to_jwt()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE auth.users
  SET raw_app_meta_data = jsonb_set(
    COALESCE(raw_app_meta_data, '{}'::jsonb),
    '{onboarding_step}',
    to_jsonb(NEW.onboarding_step)
  )
  WHERE id = NEW.id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth;

-- 3. Trigger on Profiles table
DROP TRIGGER IF EXISTS on_profile_onboarding_change ON public.profiles;
CREATE TRIGGER on_profile_onboarding_change
  AFTER UPDATE OF onboarding_step ON public.profiles
  FOR EACH ROW
  WHEN (OLD.onboarding_step IS DISTINCT FROM NEW.onboarding_step)
  EXECUTE PROCEDURE public.sync_onboarding_to_jwt();

-- 4. Trigger to automatically unlock Wardrobe step
CREATE OR REPLACE FUNCTION public.check_wardrobe_completion()
RETURNS TRIGGER AS $$
BEGIN
  -- If this is their first item, update their profile
  UPDATE public.profiles
  SET onboarding_step = 'COMPLETED'
  WHERE id = NEW.user_id AND onboarding_step = 'PENDING_WARDROBE';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_first_wardrobe_item ON public.wardrobe_items;
CREATE TRIGGER on_first_wardrobe_item
  AFTER INSERT ON public.wardrobe_items
  FOR EACH ROW
  EXECUTE PROCEDURE public.check_wardrobe_completion();

-- 5. StyleDNA Core Updates
ALTER TABLE public.style_dna
ADD COLUMN IF NOT EXISTS modesty_level INTEGER DEFAULT 3 CHECK (modesty_level BETWEEN 1 AND 5),
ADD COLUMN IF NOT EXISTS climate_preference TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS visual_dna_score INTEGER CHECK (visual_dna_score BETWEEN 0 AND 100),
ADD COLUMN IF NOT EXISTS confidence_dna_score INTEGER CHECK (confidence_dna_score BETWEEN 0 AND 100),
ADD COLUMN IF NOT EXISTS wardrobe_dna_score INTEGER CHECK (wardrobe_dna_score BETWEEN 0 AND 100),
ADD COLUMN IF NOT EXISTS consistency_dna_score INTEGER CHECK (consistency_dna_score BETWEEN 0 AND 100),
ADD COLUMN IF NOT EXISTS growth_potential_score INTEGER CHECK (growth_potential_score BETWEEN 0 AND 100),
ADD COLUMN IF NOT EXISTS master_dna_score INTEGER CHECK (master_dna_score BETWEEN 0 AND 100);

-- 6. RPC for Atomic Transaction (Onboarding Step 1 -> DNA)
CREATE OR REPLACE FUNCTION public.generate_style_dna(
    p_user_id UUID,
    p_height TEXT,
    p_weight TEXT,
    p_body_shape TEXT,
    p_skin_tone TEXT,
    p_lifestyle TEXT,
    p_budget TEXT,
    p_personality TEXT,
    p_confidence_level INTEGER,
    p_fashion_goals TEXT[],
    p_style_archetype TEXT,
    p_fashion_risk_score INTEGER,
    p_modesty_level INTEGER,
    p_climate_preference TEXT[],
    p_visual_dna_score INTEGER,
    p_confidence_dna_score INTEGER,
    p_wardrobe_dna_score INTEGER,
    p_consistency_dna_score INTEGER,
    p_growth_potential_score INTEGER,
    p_master_dna_score INTEGER,
    p_fit_preference TEXT
) RETURNS void AS $$
BEGIN
    -- 0. Ensure profile exists (heal broken signups)
    INSERT INTO public.profiles (id, is_onboarded, onboarding_step)
    VALUES (p_user_id, false, 'PENDING_DNA')
    ON CONFLICT (id) DO NOTHING;

    -- 1. Insert or update Style DNA
    INSERT INTO public.style_dna (
        user_id,
        schema_version,
        height,
        weight,
        body_shape,
        skin_tone,
        lifestyle,
        budget,
        personality,
        confidence_level,
        fashion_goals,
        style_archetype_primary,
        fashion_risk_score,
        modesty_level,
        climate_preference,
        visual_dna_score,
        confidence_dna_score,
        wardrobe_dna_score,
        consistency_dna_score,
        growth_potential_score,
        master_dna_score,
        color_dna,
        fit_dna
    ) VALUES (
        p_user_id,
        '1.0',
        p_height,
        p_weight,
        p_body_shape,
        p_skin_tone,
        p_lifestyle,
        p_budget,
        p_personality,
        p_confidence_level,
        p_fashion_goals,
        p_style_archetype,
        p_fashion_risk_score,
        p_modesty_level,
        p_climate_preference,
        p_visual_dna_score,
        p_confidence_dna_score,
        p_wardrobe_dna_score,
        p_consistency_dna_score,
        p_growth_potential_score,
        p_master_dna_score,
        '{"preferred": [], "avoid": [], "power": []}'::jsonb,
        jsonb_build_object('fit_preference', p_fit_preference)
    )
    ON CONFLICT (user_id) DO UPDATE SET
        height = EXCLUDED.height,
        weight = EXCLUDED.weight,
        body_shape = EXCLUDED.body_shape,
        skin_tone = EXCLUDED.skin_tone,
        lifestyle = EXCLUDED.lifestyle,
        budget = EXCLUDED.budget,
        personality = EXCLUDED.personality,
        confidence_level = EXCLUDED.confidence_level,
        fashion_goals = EXCLUDED.fashion_goals,
        style_archetype_primary = EXCLUDED.style_archetype_primary,
        fashion_risk_score = EXCLUDED.fashion_risk_score,
        modesty_level = EXCLUDED.modesty_level,
        climate_preference = EXCLUDED.climate_preference,
        visual_dna_score = EXCLUDED.visual_dna_score,
        confidence_dna_score = EXCLUDED.confidence_dna_score,
        wardrobe_dna_score = EXCLUDED.wardrobe_dna_score,
        consistency_dna_score = EXCLUDED.consistency_dna_score,
        growth_potential_score = EXCLUDED.growth_potential_score,
        master_dna_score = EXCLUDED.master_dna_score,
        fit_dna = EXCLUDED.fit_dna,
        updated_at = NOW();

    -- 2. Update Profile State
    UPDATE public.profiles
    SET 
        is_onboarded = true, -- Keep for legacy compatibility during transition
        onboarding_step = 'PENDING_WARDROBE',
        updated_at = NOW()
    WHERE id = p_user_id AND onboarding_step = 'PENDING_DNA';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. Grant execution permissions
GRANT EXECUTE ON FUNCTION public.generate_style_dna(
    UUID, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER, TEXT[], TEXT, INTEGER, INTEGER, TEXT[], INTEGER, INTEGER, INTEGER, INTEGER, INTEGER, INTEGER, TEXT
) TO authenticated;