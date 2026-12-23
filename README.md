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

1. Push this folder to a GitHub repository (`main` branch) — repo: `smartloanhiru-ctrl/smart-loan-website`.
2. In your GitHub repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Add Supabase secrets in **Settings → Secrets and variables → Actions**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. The included `.github/workflows/deploy.yml` workflow will build and publish your site automatically.
5. A `public/CNAME` file (containing `www.smartloan.lk`) is already included, so GitHub Pages will automatically
   recognize the custom domain on every deploy. You can also set/verify it under
   **Settings → Pages → Custom domain**.
6. **Configure your DNS** at your domain registrar (e.g. wherever `smartloan.lk` was purchased) by adding these records:

   | Type  | Host/Name | Value                     |
   |-------|-----------|---------------------------|
   | CNAME | `www`     | `smartloanhiru-ctrl.github.io` |
   | A     | `@`       | `185.199.108.153`          |
   | A     | `@`       | `185.199.109.153`          |
   | A     | `@`       | `185.199.110.153`          |
   | A     | `@`       | `185.199.111.153`          |

   - The `CNAME` record makes `www.smartloan.lk` point to GitHub Pages.
   - The 4 `A` records make the bare `smartloan.lk` (no `www`) redirect to the same site, in case visitors
     type the domain without `www`.
7. Wait for DNS propagation (can take a few minutes up to 24 hours), then check **Settings → Pages** — GitHub
   will show a green checkmark once the domain is verified and HTTPS is issued automatically (free SSL certificate).
8. Once verified, your site will be live at `https://www.smartloan.lk`.
