import type { FaqItem } from './faqs';

export interface FiberPackage {
  id: string;
  name: string;
  speedLabel: string;
  speedValue: number;
  priceTotal: number;
  priceNote: string;
  badge?: string;
  featured?: boolean;
  idealFor: string;
  benefits: string[];
}

/**
 * Paket resmi XL Home Fiber (FTTH) wilayah Jabodetabek.
 * Harga mengikuti flyer resmi (Rp254.190, Rp265.290, Rp331.890, Rp442.890 — setara PPN 11% inklusif)
 * dengan gratis biaya instalasi selama periode promo.
 */
export const fiberPackages: FiberPackage[] = [
  {
    id: 'ftth-250',
    name: 'XL Home Fiber 250 Mbps',
    speedLabel: '250 Mbps',
    speedValue: 250,
    priceTotal: 254190,
    priceNote: 'Per bulan · Gratis biaya instalasi',
    idealFor: 'Rumah keluarga, WFH & streaming 4K',
    benefits: [
      'Jaringan 100% fiber optic (FTTH)',
      'Gratis biaya instalasi',
      'Koneksi stabil & ping rendah',
      'Internet tanpa batas (unlimited)',
    ],
  },
  {
    id: 'ftth-300',
    name: 'XL Home Fiber 300 Mbps',
    speedLabel: '300 Mbps',
    speedValue: 300,
    priceTotal: 265290,
    priceNote: 'Per bulan · Gratis biaya instalasi',
    badge: 'Paling Hemat',
    featured: true,
    idealFor: 'Banyak perangkat, Smart TV & gaming',
    benefits: [
      'Jaringan 100% fiber optic (FTTH)',
      'Gratis biaya instalasi',
      'Koneksi stabil & ping rendah',
      'Internet tanpa batas (unlimited)',
    ],
  },
  {
    id: 'ftth-400',
    name: 'XL Home Fiber 400 Mbps',
    speedLabel: '400 Mbps',
    speedValue: 400,
    priceTotal: 331890,
    priceNote: 'Per bulan · Gratis biaya instalasi',
    idealFor: 'Rumah 2 lantai, CCTV & upload besar',
    benefits: [
      'Jaringan 100% fiber optic (FTTH)',
      'Gratis biaya instalasi',
      'Koneksi stabil & ping rendah',
      'Internet tanpa batas (unlimited)',
    ],
  },
  {
    id: 'ftth-500',
    name: 'XL Home Fiber 500 Mbps',
    speedLabel: '500 Mbps',
    speedValue: 500,
    priceTotal: 442890,
    priceNote: 'Per bulan · Gratis biaya instalasi',
    idealFor: 'Kantor kecil, studio konten & live streaming',
    benefits: [
      'Jaringan 100% fiber optic (FTTH)',
      'Gratis biaya instalasi',
      'Koneksi stabil & ping rendah',
      'Internet tanpa batas (unlimited)',
    ],
  },
];

export const fiberEntryPackage = fiberPackages[0];

export const fiberStats = [
  { value: '250–500 Mbps', label: 'Pilihan kecepatan FTTH' },
  { value: 'Fiber Optic', label: 'Kabel langsung ke rumah' },
  { value: 'Gratis Pasang', label: 'Bebas biaya instalasi' },
  { value: 'Unlimited', label: 'Internet tanpa batas' },
  { value: 'Jabodetabek', label: 'Cek coverage via WA' },
];

export const fwaVsFiberRows = [
  {
    aspect: 'Teknologi jaringan',
    fiber: 'Kabel fiber optic (FTTH) langsung ke rumah',
    fwa: 'Sinyal nirkabel 4G/5G (tanpa tarik kabel)',
  },
  {
    aspect: 'Pilihan kecepatan',
    fiber: '250 / 300 / 400 / 500 Mbps',
    fwa: '50 / 100 Mbps',
  },
  {
    aspect: 'Harga mulai',
    fiber: 'Rp254.190/bulan',
    fwa: 'Setara Rp180.375/bln (Bayar 3 Dapat 4) atau Rp243.090/bln',
  },
  {
    aspect: 'Biaya pemasangan',
    fiber: 'Gratis biaya instalasi (selama promo)',
    fwa: 'Gratis biaya pemasangan (selama promo)',
  },
  {
    aspect: 'Kestabilan & ping',
    fiber: 'Sangat stabil, tahan cuaca, ideal gaming & upload besar',
    fwa: 'Bergantung kekuatan sinyal di lokasi & posisi modem',
  },
  {
    aspect: 'Paling cocok untuk',
    fwa: 'Kos, apartemen, kontrakan, ruko sewa, area belum ada kabel fiber',
    fiber: 'Rumah tetap yang sudah dilewati jalur kabel fiber XL Home',
  },
];

export const fiberFaqs: FaqItem[] = [
  {
    question: 'Apa itu XL Home Fiber (FTTH)?',
    answer:
      'XL Home Fiber (Fiber to the Home / FTTH) adalah layanan internet rumah berbasis kabel serat optik yang ditarik langsung ke dalam rumah. Hasilnya koneksi lebih stabil, kecepatan tinggi hingga 500 Mbps, dan latensi (ping) rendah untuk gaming, WFH, serta streaming 4K.',
  },
  {
    question: 'Berapa harga paket XL Home Fiber di Jabodetabek?',
    answer:
      'Tersedia 4 pilihan kecepatan: 250 Mbps Rp254.190/bulan, 300 Mbps Rp265.290/bulan, 400 Mbps Rp331.890/bulan, dan 500 Mbps Rp442.890/bulan. Semuanya sudah gratis biaya instalasi selama periode promo berlangsung.',
  },
  {
    question: 'Kenapa selisih 250 Mbps ke 300 Mbps hanya Rp11.100?',
    answer:
      'Sesuai skema promo XL Home Fiber saat ini, paket 300 Mbps (Rp265.290/bulan) memang diposisikan sebagai opsi paling hemat dibanding 250 Mbps (Rp254.190/bulan) karena kamu dapat tambahan kecepatan 50 Mbps dengan selisih biaya yang sangat tipis.',
  },
  {
    question: 'Apakah harga tersebut sudah termasuk biaya instalasi dan PPN?',
    answer:
      'Ya, seluruh paket sudah gratis biaya instalasi dan nominal harga yang tertera sesuai tarif promo yang sudah memperhitungkan PPN 11%. Rincian tagihan lengkap akan dikonfirmasi ulang lewat WhatsApp sebelum jadwal pemasangan.',
  },
  {
    question: 'Bagaimana cara cek apakah rumah saya sudah tercover jaringan FTTH?',
    answer:
      'Cukup klik tombol WhatsApp lalu kirim alamat lengkap atau share location. Tim kami cek ketersediaan jalur kabel fiber (ODP) di titik rumah kamu secara gratis sebelum pendaftaran.',
  },
  {
    question: 'Bagaimana kalau alamat saya belum dilewati kabel fiber XL Home?',
    answer:
      'Kalau jalur fiber belum masuk atau port sedang penuh, kamu tetap bisa pakai XL SATU FWA (internet rumah tanpa tarik kabel 50/100 Mbps) sebagai alternatif praktis di alamat yang sama.',
  },
];
