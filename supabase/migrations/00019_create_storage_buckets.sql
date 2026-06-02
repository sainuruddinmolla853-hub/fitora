-- Migration: 00019_create_storage_buckets
-- Description: Secure storage architecture for User Uploads and Generations
-- CTO SECURITY AUDIT: Wardrobe images MUST be private. Try-on results MUST be private.
-- Only public catalogs can be public.

-- 1. Create Wardrobe Uploads Bucket (PRIVATE)
INSERT INTO storage.buckets (id, name, public)
VALUES ('wardrobe-uploads', 'wardrobe-uploads', false)
ON CONFLICT (id) DO NOTHING;

-- RLS for Wardrobe Uploads
CREATE POLICY "Users can upload their own wardrobe images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'wardrobe-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own wardrobe images"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'wardrobe-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own wardrobe images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'wardrobe-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

-- 2. Create Try-On Results Bucket (PRIVATE)
INSERT INTO storage.buckets (id, name, public)
VALUES ('try-on-results', 'try-on-results', false)
ON CONFLICT (id) DO NOTHING;

-- RLS for Try-On Results
CREATE POLICY "Users can view their own try-on results"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'try-on-results' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Note: Insert policy for try-on-results is handled via Service Role in Edge Functions, 
-- bypassing RLS since the AI generates and uploads the image.
