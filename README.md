# Website Statis Dewa · WiFi XL (Jabodetabek)

Landing page statis & SEO hiper-lokal untuk promosi pemasangan **WiFi XL Wireless** wilayah **Jabodetabek** oleh **Dewa**.

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```

## Build Statis (Production)
```bash
npm run build
```
Output statis tersimpan di folder `dist/` dan siap di-deploy ke **Cloudflare Pages**, **Netlify**, atau **Vercel**.

## File Data yang Paling Sering Diedit
- `src/data/site.ts` — Nama sales, nomor WhatsApp, jam layanan, teks disclaimer, dan default meta SEO.
- `src/data/packages.ts` — Daftar paket, harga (saat ini masih **placeholder**), kecepatan, dan benefit.
- `src/data/areas.ts` — 10 wilayah Jabodetabek (nama, kecamatan, catatan lokal, meta title & description).
- `src/data/faqs.ts` — Daftar pertanyaan umum.

## Checklist Sebelum Launching
1. Ganti `site` di `astro.config.mjs` dan URL sitemap di `public/robots.txt` ke domain asli.
2. Perbarui harga & kuota paket di `src/data/packages.ts` sesuai promo XL terbaru.
3. Ganti teks testimoni ilustrasi di `src/pages/index.astro` dengan foto/testimoni asli pelanggan Dewa.
4. Daftarkan `https://domain-kamu.com/sitemap-index.xml` ke Google Search Console.
