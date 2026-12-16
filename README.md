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

## Deploying to GitHub Pages & Custom Domain (`www.smartloan.lk`)

1. Push this folder to a GitHub repository (`main` branch).
2. In your GitHub repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will build and publish your site automatically.
4. When ready to connect `www.smartloan.lk`, add your custom domain under **Settings → Pages → Custom domain** and point your DNS `CNAME` / `A` records to GitHub Pages.
