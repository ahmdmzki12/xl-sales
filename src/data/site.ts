export const siteConfig = {
  brandName: 'XL SATU FWA Jabodetabek',
  salesName: 'Dewa',
  roleLabel: 'Agen Pemasaran Jabodetabek',
  regionLabel: 'Jabodetabek',
  whatsappNumber: '6287747643009',
  whatsappDisplay: '0877-4764-3009',
  serviceHours: 'Setiap hari, 08.00 – 21.00 WIB',
  // Isi saat sudah mendaftar Google Search Console & GA4 (biarkan kosong jika belum)
  gscVerification: '',
  ga4MeasurementId: '',
  disclaimer:
    'Website ini dikelola oleh agen pemasaran wilayah Jabodetabek, bukan situs utama PT XL Axiata Tbk. Harga, kuota, dan ketersediaan jaringan mengikuti syarat & ketentuan terbaru yang berlaku.',
  meta: {
    defaultTitle: 'Pasang XL SATU FWA Jabodetabek | WiFi Wireless Tanpa Kabel',
    defaultDescription:
      'Pasang internet rumah XL SATU FWA tanpa tarik kabel di Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Cek jaringan & info paket via WhatsApp.',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWaMessage(_source: string, area?: string, pkg?: string): string {
  const parts = [`Halo Mas ${siteConfig.salesName}, saya mau tanya pemasangan XL SATU FWA`];
  if (pkg) parts.push(`untuk paket ${pkg}`);
  if (area) parts.push(`di daerah ${area}`);
  return `${parts.join(' ')}. Bisa bantu cek jaringannya?`;
}

export function buildFiberWaMessage(_source: string, area?: string, pkg?: string): string {
  const parts = [`Halo Mas ${siteConfig.salesName}, saya mau tanya pemasangan XL Home Fiber (FTTH)`];
  if (pkg) parts.push(`untuk paket ${pkg}`);
  if (area) parts.push(`di daerah ${area}`);
  return `${parts.join(' ')}. Bisa bantu cek coverage kabel fiber di alamat saya?`;
}
