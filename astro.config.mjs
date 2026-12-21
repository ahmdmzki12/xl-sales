import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://xljabodetabek.id',
  integrations: [
    sitemap({
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  build: {
    // Inline compiled Tailwind CSS to eliminate render-blocking stylesheet request on mobile
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
});
