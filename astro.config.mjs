import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = 'https://wifixl.id';

// Kawasan lama yang digabung ke silo kecamatan:
// Depok -> /area/depok/<kecamatan>/, Jakarta Selatan -> /area/jakarta-selatan/<kecamatan>/.
// Redirect ini jaga link lama tetap hidup; halaman barunya ada di src/pages/area/depok/
// dan src/pages/area/jakarta-selatan/.
const legacyDepokSlugs = [
  'margonda-depok',
  'pancoran-mas',
  'sukmajaya',
  'cimanggis',
  'cinere',
  'tapos-cilodong',
  'sawangan',
];

const legacyJakselSlugs = [
  'cilandak',
  'tebet',
  'pasar-minggu',
  'jagakarsa',
  'kebayoran-baru',
  'kebayoran-lama',
  'setiabudi',
  'mampang-prapatan',
  'pancoran',
];

const legacyAreaRedirects = {
  '/area/margonda-depok': '/area/depok/beji/',
  '/area/pancoran-mas': '/area/depok/pancoran-mas/',
  '/area/sukmajaya': '/area/depok/sukmajaya/',
  '/area/cimanggis': '/area/depok/cimanggis/',
  '/area/cinere': '/area/depok/cinere/',
  '/area/tapos-cilodong': '/area/depok/tapos/',
  '/area/sawangan': '/area/depok/sawangan/',
  '/area/cilandak': '/area/jakarta-selatan/cilandak/',
  '/area/tebet': '/area/jakarta-selatan/tebet/',
  '/area/pasar-minggu': '/area/jakarta-selatan/pasar-minggu/',
  '/area/jagakarsa': '/area/jakarta-selatan/jagakarsa/',
  '/area/kebayoran-baru': '/area/jakarta-selatan/kebayoran-baru/',
  '/area/kebayoran-lama': '/area/jakarta-selatan/kebayoran-lama/',
  '/area/setiabudi': '/area/jakarta-selatan/setiabudi/',
  '/area/mampang-prapatan': '/area/jakarta-selatan/mampang-prapatan/',
  '/area/pancoran': '/area/jakarta-selatan/pancoran/',
};

export default defineConfig({
  site: siteUrl,
  redirects: legacyAreaRedirects,
  integrations: [
    sitemap({
      filter(page) {
        const pathname = new URL(page).pathname.replace(/\/$/, '');
        return ![...legacyDepokSlugs, ...legacyJakselSlugs].some((slug) => pathname === `/area/${slug}`);
      },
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
