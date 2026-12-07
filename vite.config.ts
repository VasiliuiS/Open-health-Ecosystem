import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Uses relative base './' so the build works automatically on GitHub Pages
// (both username.github.io/repo-name and custom domains), Netlify, Vercel, and Cloudflare Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
