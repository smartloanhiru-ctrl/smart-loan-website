-- Supabase Setup Script for Smart Loan Website
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Create site_config table
CREATE TABLE IF NOT EXISTS site_config (
  id TEXT PRIMARY KEY DEFAULT 'main',
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Insert default config (optional - will be created by app)
INSERT INTO site_config (id, data, updated_at)
VALUES ('main', '{"theme": {"primaryColor": "#1e40af"}, "hero": {}, "offers": [], "news": [], "branches": [], "directors": [], "loanProducts": [], "contact": {}}'::jsonb, NOW())
ON CONFLICT (id) DO NOTHING;

-- 3. Make storage bucket public
-- Note: First create the bucket named 'site-media' in Storage section

-- Enable public read access for the 'site-media' bucket
CREATE POLICY "Allow public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'site-media');

-- Allow authenticated users to upload files
CREATE POLICY "Allow authenticated upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'site-media' 
  AND auth.role() = 'authenticated'
);

-- Allow authenticated users to update their files
CREATE POLICY "Allow authenticated update"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'site-media' 
  AND auth.role() = 'authenticated'
);

-- Allow authenticated users to delete their files
CREATE POLICY "Allow authenticated delete"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'site-media' 
  AND auth.role() = 'authenticated'
);

-- 4. Enable email/password auth (if not already enabled)
-- Go to Authentication -> Providers -> Email/Password

-- 5. Create admin users (run after setting up auth)
-- Note: You need to sign up admin users through the app's admin login page
-- The app will create users in the auth.users table