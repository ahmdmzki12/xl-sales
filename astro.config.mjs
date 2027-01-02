import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = 'https://wifixl.id';

// Kawasan lama yang digabung ke silo kecamatan:
// Depok -> /area/depok/<kecamatan>/, Jakarta Selatan -> /area/jakarta-selatan/<kecamatan>/,
// Bogor -> /area/bogor/<kecamatan>/. Redirect ini jaga link lama tetap hidup; halaman
// barunya ada di src/pages/area/depok/, jakarta-selatan/, dan bogor/.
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

const legacyBogorSlugs = [
  'cibinong-bojonggede',
  'bogor-tengah',
  'bogor-barat',
  'bogor-utara',
  'tanah-sareal',
  'gunung-putri',
  'cileungsi',
  'sentul-city',
  'parung-bogor',
  'ciawi-bogor',
  'jonggol-bogor',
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
  '/area/cibinong-bojonggede': '/area/bogor/cibinong/',
  '/area/bogor-tengah': '/area/bogor/bogor-tengah/',
  '/area/bogor-barat': '/area/bogor/bogor-barat/',
  '/area/bogor-utara': '/area/bogor/bogor-utara/',
  '/area/tanah-sareal': '/area/bogor/tanah-sareal/',
  '/area/gunung-putri': '/area/bogor/gunung-putri/',
  '/area/cileungsi': '/area/bogor/cileungsi/',
  '/area/sentul-city': '/area/bogor/babakan-madang/',
  '/area/parung-bogor': '/area/bogor/parung/',
  '/area/ciawi-bogor': '/area/bogor/ciawi/',
  '/area/jonggol-bogor': '/area/bogor/jonggol/',
};

export default defineConfig({
  site: siteUrl,
  redirects: legacyAreaRedirects,
  integrations: [
    sitemap({
      filter(page) {
        const pathname = new URL(page).pathname.replace(/\/$/, '');
        return ![...legacyDepokSlugs, ...legacyJakselSlugs, ...legacyBogorSlugs].some(
          (slug) => pathname === `/area/${slug}`,
        );
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        if (
          pathname === '/' ||
          pathname === '/panduan/' ||
          pathname === '/panduan/pasang-wifi-terdekat-jabodetabek/'
        ) {
          item.lastmod = '2027-01-02';
        } else if (pathname.startsWith('/area/bogor/')) {
          item.lastmod = '2026-12-31';
        } else if (pathname === '/fiber/') {
          item.lastmod = '2026-12-29';
        } else if (
          pathname.startsWith('/area/depok/') ||
          pathname.startsWith('/area/jakarta-selatan/')
        ) {
          item.lastmod = '2026-12-25';
        } else if (
          pathname === '/area/' ||
          pathname === '/paket/' ||
          pathname.startsWith('/panduan/')
        ) {
          item.lastmod = '2026-12-29';
        }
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
