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
- `src/data/depok.ts` — Data silo SEO lokal Kota Depok: 11 kecamatan & 63 kelurahan (kode pos, konten unik, FAQ lokal, meta, relasi kecamatan). Dipakai halaman `/area/depok/` dan `/area/depok/<kecamatan>/`.
- `src/data/jakarta-selatan.ts` — Data silo SEO lokal Jakarta Selatan: 10 kecamatan & 65 kelurahan (kode pos, konten unik, FAQ lokal, meta, relasi kecamatan). Dipakai halaman `/area/jakarta-selatan/` dan `/area/jakarta-selatan/<kecamatan>/`.
- `src/data/bogor.ts` — Data silo SEO lokal Bogor: 46 kecamatan (6 Kota Bogor dengan 68 kelurahan berkode pos + 40 Kabupaten Bogor dengan 19 kelurahan dan 416 desa), konten unik, FAQ lokal, meta, dan relasi kecamatan. Dipakai halaman `/area/bogor/` dan `/area/bogor/<kecamatan>/`.
- `src/data/faqs.ts` — Daftar pertanyaan umum.

### Catatan SEO Lokal Depok, Jakarta Selatan & Bogor
- Hub Kota Depok: `src/pages/area/depok/index.astro` → `/area/depok/`.
- Halaman kecamatan Depok: `src/pages/area/depok/[kecamatan].astro` → `/area/depok/beji/`, `/area/depok/pancoran-mas/`, dst.
- Hub Jakarta Selatan: `src/pages/area/jakarta-selatan/index.astro` → `/area/jakarta-selatan/`.
- Halaman kecamatan Jakarta Selatan: `src/pages/area/jakarta-selatan/[kecamatan].astro` → `/area/jakarta-selatan/cilandak/`, `/area/jakarta-selatan/tebet/`, dst.
- Hub Bogor (Kota & Kabupaten): `src/pages/area/bogor/index.astro` → `/area/bogor/` (daftar 46 kecamatan; grup Kabupaten Bogor dapat dibuka dari accordion).
- Halaman kecamatan Bogor: `src/pages/area/bogor/[kecamatan].astro` → `/area/bogor/bogor-tengah/`, `/area/bogor/cibinong/`, `/area/bogor/cileungsi/`, dst.
- Kawasan lama sudah dihapus dari `areas.ts` dan diarahkan 301 ke halaman kecamatan lewat `vercel.json`, `public/_redirects`, dan `redirects` di `astro.config.mjs`:
  - Depok: `margonda-depok`, `pancoran-mas`, `sukmajaya`, `cimanggis`, `cinere`, `tapos-cilodong`, `sawangan`.
  - Jakarta Selatan: `cilandak`, `tebet`, `pasar-minggu`, `jagakarsa`, `kebayoran-baru`, `kebayoran-lama`, `setiabudi`, `mampang-prapatan`, `pancoran`.
  - Bogor: `cibinong-bojonggede`, `bogor-tengah`, `bogor-barat`, `bogor-utara`, `tanah-sareal`, `gunung-putri`, `cileungsi`, `sentul-city`, `parung-bogor`, `ciawi-bogor`, `jonggol-bogor`.
- Sitemap otomatis memfilter URL lama tersebut (lihat `astro.config.mjs`).
- Kode pos per desa di Kabupaten Bogor belum tersedia di sumber data, jadi halaman kecamatan Kabupaten Bogor menampilkan kode pos kecamatan; halaman Kota Bogor menampilkan kode pos per kelurahan.

## Checklist Sebelum Launching
1. Ganti `site` di `astro.config.mjs` dan URL sitemap di `public/robots.txt` ke domain asli.
2. Perbarui harga & kuota paket di `src/data/packages.ts` sesuai promo XL terbaru.
3. Ganti teks testimoni ilustrasi di `src/pages/index.astro` dengan foto/testimoni asli pelanggan Dewa.
4. Daftarkan `https://domain-kamu.com/sitemap-index.xml` ke Google Search Console.
