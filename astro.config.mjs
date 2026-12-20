import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Ganti dengan domain asli saat sudah deploy
  site: 'https://wifixl-jabodetabek.example.com',
  integrations: [sitemap()],
  build: {
    // Emit a single minified cacheable stylesheet so HTML pages stay lean
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
});
