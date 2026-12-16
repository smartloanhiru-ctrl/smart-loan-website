import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Change base to '/<your-repo-name>/' if deploying to github.io/<repo-name>
// Keep '/' if deploying to a custom domain like www.smartloan.lk, Vercel, or Netlify
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
});
