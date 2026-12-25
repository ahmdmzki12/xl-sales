export interface WifiPackage {
  id: string;
  name: string;
  speedLabel: string;
  billingType: string;
  periodLabel: string;
  priceTotal: number;
  pricePerMonthNote: string;
  badge?: string;
  featured?: boolean;
  promoFooter?: string;
  benefits: string[];
}

/**
 * Paket resmi XL SATU Fixed Wireless Access (FWA).
 * Semua harga SUDAH termasuk PPN & gratis biaya pemasangan.
 */
export const packages: WifiPackage[] = [
  {
    id: 'fwa-50-b3g4',
    name: 'XL SATU FWA 50 Mbps (Bayar 3 Dapat 4 Bulan)',
    speedLabel: '50 Mbps',
    billingType: 'Bayar 3, Dapat 4',
    periodLabel: 'untuk 4 bulan',
    priceTotal: 721500,
    pricePerMonthNote: 'Gratis 1 bulan · Setara Rp180.375/bln',
    promoFooter: 'Bonus 3 bulan Vidio Lite & CATCHPLAY',
    benefits: [
      'Bayar 3 bulan langsung aktif 4 bulan',
      'Sudah termasuk PPN',
      'Gratis biaya pemasangan',
      'Sewa alat modem WiFi (support 5G)',
      'Internet Unlimited tanpa batas kuota',
    ],
  },
  {
    id: 'fwa-100-bulanan',
    name: 'XL SATU FWA 100 Mbps (Bulanan)',
    speedLabel: '100 Mbps',
    billingType: 'Bulanan',
    periodLabel: 'per bulan',
    priceTotal: 243090,
    pricePerMonthNote: 'Sudah termasuk PPN · Bayar per bulan',
    badge: 'Paling Diminati',
    featured: true,
    promoFooter: 'Bonus 3 bulan Vidio Lite & CATCHPLAY',
    benefits: [
      'Sudah termasuk PPN',
      'Gratis biaya pemasangan',
      'Sewa alat modem WiFi (support 5G)',
      'Internet Unlimited tanpa batas kuota',
      'Pembayaran di awal baru proses pemasangan',
    ],
  },
  {
    id: 'fwa-100-b3g4',
    name: 'XL SATU FWA 100 Mbps (Bayar 3 Dapat 4 Bulan)',
    speedLabel: '100 Mbps',
    billingType: 'Bayar 3, Dapat 4',
    periodLabel: 'untuk 4 bulan',
    priceTotal: 876900,
    pricePerMonthNote: 'Gratis 1 bulan · Setara Rp219.225/bln',
    promoFooter: 'Bonus 3 bulan Vidio Lite & CATCHPLAY',
    benefits: [
      'Bayar 3 bulan langsung aktif 4 bulan',
      'Sudah termasuk PPN',
      'Gratis biaya pemasangan',
      'Sewa alat modem WiFi (support 5G)',
      'Internet Unlimited tanpa batas kuota',
    ],
  },
];

export const homePackages = packages;
export const monthlyPackage = packages[1];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPriceNumber(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Jawaban singkat harga paket untuk FAQ halaman area / kecamatan. */
export function buildPackagePriceAnswer(): string {
  const promo50 = homePackages.find((pkg) => pkg.id === 'fwa-50-b3g4') ?? homePackages[0];
  const promo100 = homePackages.find((pkg) => pkg.id === 'fwa-100-b3g4') ?? homePackages[homePackages.length - 1];

  return `Paket 50 Mbps Bayar 3 Dapat 4 total ${formatRupiah(promo50.priceTotal)} untuk 4 bulan (setara Rp${formatPriceNumber(promo50.priceTotal / 4)}/bulan). Paket 100 Mbps tersedia bulanan ${formatRupiah(monthlyPackage.priceTotal)} atau Bayar 3 Dapat 4 total ${formatRupiah(promo100.priceTotal)} (setara Rp${formatPriceNumber(promo100.priceTotal / 4)}/bulan). Semua harga sudah termasuk PPN, sewa modem, dan gratis biaya pemasangan selama promo.`;
}
