# Smart Loan Website Setup Guide

## Complete Setup for Image Uploads

Follow these steps to enable image uploads to cloud storage:

### 1. Create Supabase Project

1. Go to https://supabase.com and create an account
2. Create a new project
3. Wait for database to initialize (2-3 minutes)

### 2. Get Project Credentials

1. Go to **Project Settings → API**
2. Copy:
   - **Project URL** (use as `VITE_SUPABASE_URL`)
   - **anon public key** (use as `VITE_SUPABASE_ANON_KEY`)

### 3. Set Up Storage Bucket

1. Go to **Storage → Create new bucket**
2. Bucket name: `site-media` (must match exactly)
3. Options:
   - ✅ Public bucket
   - ✅ Enable public access for reading files
4. Click **Create bucket**

### 4. Set Up Database Table

1. Go to **SQL Editor**
2. Run this SQL script:
```sql
CREATE TABLE IF NOT EXISTS site_config (
  id TEXT PRIMARY KEY DEFAULT 'main',
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Set Up Storage Policies (Make Bucket Public)

Run this in SQL Editor to make the bucket publicly accessible:
```sql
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
```

### 6. Configure Local Environment

1. Create `.env` file in project root:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

2. Restart development server:
```bash
npm run dev
```

### 7. Test the Setup

1. Open website: http://localhost:5174
2. Click **Customize & Upload** in header
3. Go to Admin login (default credentials may be in code)
4. Check if "Cloud Storage: Configured" shows green
5. Try uploading an image

### 8. Deploy to Production (GitHub Pages)

1. Add secrets to GitHub:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

2. Push to GitHub repository
3. GitHub Actions will deploy automatically

## Troubleshooting

### Images upload but don't show publicly
- Check if bucket is public
- Verify storage policies are applied
- Check CORS settings in Supabase

### Upload fails
- Check .env file has correct values
- Verify bucket name is `site-media`
- Check internet connection

### Admin login issues
- Check authentication providers in Supabase
- Verify email/password auth is enabled

## Notes

- Without Supabase, images will only work locally (base64 data URLs)
- Cloud storage is required for images to be visible to all visitors
- All setup SQL scripts are in `supabase_setup.sql`