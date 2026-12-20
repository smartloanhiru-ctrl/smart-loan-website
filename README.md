# SMART LOAN — Redesigned Website

Modern, multilingual (English / සිංහල / தமிழ்) website for **SMART LOAN**, featuring:
- **Interactive LKR Loan & EMI Calculator**
- **Vehicle & Business Loan Products** with upfront **Required Documents Checklists**
- **Official Anti-Scam & In-Branch Collateral Policy Notice**
- **Branch Locator & Tap-to-Call Directory** (Gampaha Head Office, Kirindiwela, Nittambuwa, Kadawatha)
- **Live Customize & Upload Studio** (`#/admin` or the header **Customize & Upload** button) to edit colors, fonts, topics, branches, and upload logo/hero/offer/news images, with JSON export/import.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Supabase Setup (Required for Image Uploads)

To enable image uploads to cloud storage:

1. **Create a Supabase project** at https://supabase.com
2. **Get your project credentials:**
   - Go to **Project Settings → API**
   - Copy **Project URL** (as `VITE_SUPABASE_URL`)
   - Copy **anon public key** (as `VITE_SUPABASE_ANON_KEY`)
3. **Set up Storage:**
   - Go to **Storage → Create new bucket**
   - Name: `site-media` (exactly as in code)
   - Make it **Public**
   - Enable **Public access** for reading files
4. **Create `.env` file** in project root:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
5. **Set up database table** (run in SQL Editor):
   ```sql
   CREATE TABLE IF NOT EXISTS site_config (
     id TEXT PRIMARY KEY DEFAULT 'main',
     data JSONB NOT NULL,
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

## Deploying to GitHub Pages & Custom Domain (`www.smartloan.lk`)

1. Push this folder to a GitHub repository (`main` branch).
2. In your GitHub repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Add Supabase secrets in **Settings → Secrets and variables → Actions**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. The included `.github/workflows/deploy.yml` workflow will build and publish your site automatically.
5. When ready to connect `www.smartloan.lk`, add your custom domain under **Settings → Pages → Custom domain** and point your DNS `CNAME` / `A` records to GitHub Pages.
