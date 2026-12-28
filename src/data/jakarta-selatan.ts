import type { FaqItem } from './faqs';

export interface JakselKelurahan {
  name: string;
  kodePos: string;
}

export interface JakselUseCase {
  title: string;
  description: string;
}

export interface JakselLocalArea {
  name: string;
  note: string;
}

export interface JakselKecamatan {
  slug: string;
  name: string;
  kodePos: string;
  kelurahan: JakselKelurahan[];
  character: string;
  tagline: string;
  summary: string;
  localNote: string;
  popularUseCase: string;
  useCases: JakselUseCase[];
  localAreas: JakselLocalArea[];
  signalNote: string;
  metaTitle: string;
  metaDescription: string;
  faqs: FaqItem[];
  nearbySlugs: string[];
}

/**
 * Data 10 kecamatan di Kota Administrasi Jakarta Selatan beserta 65 kelurahan.
 * Dipakai untuk silo SEO lokal /area/jakarta-selatan/ dan /area/jakarta-selatan/<kecamatan>/.
 * Daftar wilayah & kode pos mengikuti data Kemendagri / Pos Indonesia.
 */
export const jakselKecamatan: JakselKecamatan[] = [
  {
    slug: 'cilandak',
    name: 'Cilandak',
    kodePos: '12410–12450',
    kelurahan: [
      { name: 'Cipete Selatan', kodePos: '12410' },
      { name: 'Gandaria Selatan', kodePos: '12420' },
      { name: 'Cilandak Barat', kodePos: '12430' },
      { name: 'Lebak Bulus', kodePos: '12440' },
      { name: 'Pondok Labu', kodePos: '12450' },
    ],
    character: 'Hunian mapan & koridor TB Simatupang',
    tagline: 'Rumah, kos eksklusif & kantor kecil sekitar Fatmawati–TB Simatupang',
    summary:
      'Cilandak mencakup Cilandak Barat, Cipete Selatan, Gandaria Selatan, Lebak Bulus, dan Pondok Labu—kawasan hunian mapan dengan akses ke koridor Fatmawati, TB Simatupang, dan MRT Lebak Bulus.',
    localNote:
      'Dari rumah di Fatmawati dan Pondok Labu sampai apartemen serta kos di sekitar Lebak Bulus dan Cipete, banyak bangunan yang sudah punya internet kabel tetapi butuh koneksi tambahan atau instalasi yang lebih cepat. XL SATU FWA cukup dicolok ke listrik, tanpa izin bor atau tarik kabel baru dari pengelola.',
    popularUseCase: 'Rumah, kos eksklusif & WFH',
    useCases: [
      {
        title: 'Rumah keluarga & WFH di Cilandak Barat dan Pondok Labu',
        description:
          'Koneksi unlimited 50–100 Mbps untuk meeting, kelas online anak, dan streaming beberapa perangkat sekaligus.',
      },
      {
        title: 'Kos & apartemen sekitar Lebak Bulus dan Fatmawati',
        description:
          'Cocok untuk unit yang tidak boleh renovasi. Modem ditempatkan dekat jendela atau balkon untuk menangkap sinyal terbaik.',
      },
      {
        title: 'Kantor kecil & ruko di koridor TB Simatupang',
        description:
          'Praktis untuk kasir digital, CCTV, dan WiFi tamu tanpa menghentikan operasional untuk penarikan kabel.',
      },
    ],
    localAreas: [
      { name: 'Cilandak Barat', note: 'Fatmawati & hunian mapan' },
      { name: 'Cipete Selatan', note: 'Kos, kafe & rumah' },
      { name: 'Gandaria Selatan', note: 'Hunian & usaha' },
      { name: 'Lebak Bulus', note: 'MRT & apartemen' },
      { name: 'Pondok Labu', note: 'Perumahan & sekolah' },
    ],
    signalNote:
      'Di Cilandak, gedung bertingkat di sekitar TB Simatupang, apartemen Lebak Bulus, dan pepohonan lebat di Pondok Labu bisa memengaruhi sinyal. Kirim share location dan nomor lantai atau unit agar kami bisa estimasi titik modem terbaik.',
    metaTitle: 'Pasang WiFi XL SATU FWA Cilandak Jaksel | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Cilandak, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Lebak Bulus, Fatmawati, Cipete & Pondok Labu via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di apartemen sekitar Lebak Bulus?',
        answer:
          'Bisa, selama sinyal di unit mencukupi. Karena tidak perlu tarik kabel atau bor dinding, pemasangan cocok untuk apartemen dan kos. Kirim nama gedung, lantai, dan nomor unit via WhatsApp agar kami cek.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Cilandak?',
        answer:
          'Kecamatan Cilandak terdiri dari Cilandak Barat, Cipete Selatan, Gandaria Selatan, Lebak Bulus, dan Pondok Labu. Semua kelurahan bisa dicek sinyalnya lewat WhatsApp.',
      },
      {
        question: 'Cocok untuk kantor kecil di TB Simatupang?',
        answer:
          'Cocok untuk kantor kecil atau studio yang butuh koneksi cepat tanpa menunggu instalasi kabel gedung. Untuk pemakaian banyak perangkat, paket 100 Mbps lebih disarankan.',
      },
      {
        question: 'Bagaimana cara cek sinyal di Cilandak?',
        answer:
          'Kirim alamat lengkap atau share location via WhatsApp. Kami cek kualitas sinyal di titik alamat lalu infokan paket dan jadwal sebelum ada pembayaran.',
      },
    ],
    nearbySlugs: ['kebayoran-baru', 'kebayoran-lama', 'pasar-minggu', 'pesanggrahan'],
  },
  {
    slug: 'jagakarsa',
    name: 'Jagakarsa',
    kodePos: '12530–12640',
    kelurahan: [
      { name: 'Tanjung Barat', kodePos: '12530' },
      { name: 'Lenteng Agung', kodePos: '12610' },
      { name: 'Jagakarsa', kodePos: '12620' },
      { name: 'Ciganjur', kodePos: '12630' },
      { name: 'Cipedak', kodePos: '12630' },
      { name: 'Srengseng Sawah', kodePos: '12640' },
    ],
    character: 'Perumahan & hunian dekat kampus',
    tagline: 'Perumahan keluarga, kos & WFH di selatan Jakarta',
    summary:
      'Jagakarsa meliputi Tanjung Barat, Lenteng Agung, Jagakarsa, Ciganjur, Cipedak, dan Srengseng Sawah—kawasan perumahan dan kos di selatan Jakarta dengan akses ke Stasiun Tanjung Barat, Stasiun Lenteng Agung, dan sekitar kampus Universitas Pancasila.',
    localNote:
      'Dari perumahan di Ciganjur dan Srengseng Sawah sampai kos di sekitar Lenteng Agung dan Tanjung Barat, banyak hunian yang belum tercover fiber atau slotnya penuh. XL SATU FWA memberi internet unlimited tanpa tarik kabel untuk rumah, kontrakan, kos, dan usaha rumahan.',
    popularUseCase: 'Perumahan keluarga, kos & WFH',
    useCases: [
      {
        title: 'Rumah keluarga di Ciganjur dan Srengseng Sawah',
        description:
          'Internet unlimited untuk anak sekolah, WFH, dan streaming tanpa kuota terbatas.',
      },
      {
        title: 'Kos mahasiswa sekitar Lenteng Agung',
        description:
          'WiFi siap pakai tanpa perlu instalasi kabel; pemilik kos cukup menyiapkan colokan listrik di titik sinyal terbaik.',
      },
      {
        title: 'Usaha rumahan di Tanjung Barat dan Cipedak',
        description:
          'Untuk toko online, katering, dan UMKM yang butuh upload cepat serta koneksi stabil.',
      },
    ],
    localAreas: [
      { name: 'Tanjung Barat', note: 'Stasiun & hunian' },
      { name: 'Lenteng Agung', note: 'Kos & kampus' },
      { name: 'Srengseng Sawah', note: 'Perumahan & kampus' },
      { name: 'Ciganjur', note: 'Hunian keluarga' },
      { name: 'Cipedak', note: 'Perumahan & kontrakan' },
      { name: 'Jagakarsa', note: 'Pusat kecamatan' },
      { name: 'Stasiun Tanjung Barat', note: 'KRL & hunian sekitar' },
      { name: 'Stasiun Lenteng Agung', note: 'Kos & akses kampus' },
      { name: 'Kampus Universitas Pancasila', note: 'Kos & rumah sekitar' },
    ],
    signalNote:
      'Wilayah Jagakarsa cukup luas dengan kontur dan pepohonan yang beragam, terutama di Ciganjur dan Srengseng Sawah. Pengecekan sebaiknya dilakukan di alamat lengkap atau share location, bukan hanya nama kelurahan.',
    metaTitle: 'Pasang WiFi XL SATU FWA Jagakarsa Jaksel | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Jagakarsa, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Lenteng Agung, Tanjung Barat, Ciganjur & Srengseng Sawah via WA.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA melayani seluruh kelurahan Jagakarsa?',
        answer:
          'Kami melayani pengecekan sinyal di Tanjung Barat, Lenteng Agung, Jagakarsa, Ciganjur, Cipedak, dan Srengseng Sawah. Ketersediaan pemasangan mengikuti hasil cek sinyal di alamat.',
      },
      {
        question: 'Cocok untuk kos mahasiswa di Lenteng Agung?',
        answer:
          'Cocok selama sinyal di lokasi kuat. Karena tanpa tarik kabel, pemilik kos tidak perlu renovasi dan penghuni bisa langsung memakai WiFi unlimited.',
      },
      {
        question: 'Apakah bisa dipasang di perumahan yang belum ada fiber?',
        answer:
          'Bisa. XL SATU FWA memakai jaringan nirkabel sehingga tidak menunggu jaringan kabel masuk ke perumahan. Selama sinyal XL kuat di rumah, layanan bisa diaktifkan.',
      },
      {
        question: 'Paket apa yang cocok untuk keluarga di Jagakarsa?',
        answer:
          'Untuk 2–4 perangkat, paket 50 Mbps sudah cukup. Jika ada WFH, belajar online, dan streaming bersamaan, paket 100 Mbps lebih nyaman.',
      },
      {
        question: 'Apakah bisa pasang WiFi di kos sekitar Stasiun Lenteng Agung dan Tanjung Barat?',
        answer:
          'Bisa selama sinyal di titik kamar atau bangunan mencukupi. XL SATU FWA tidak memerlukan tarik kabel atau bor dinding, sehingga cocok untuk kos di sekitar Stasiun Lenteng Agung, Stasiun Tanjung Barat, dan kampus Universitas Pancasila. Kirim nama kos, lantai, dan patokan jalan lewat WhatsApp.',
      },
      {
        question: 'Apakah tersedia untuk perumahan di Ciganjur dan Srengseng Sawah?',
        answer:
          'Kami melayani pengecekan sinyal di Ciganjur, Cipedak, Srengseng Sawah, dan seluruh kelurahan Jagakarsa. Karena kontur dan pepohonan di sebagian perumahan bisa memengaruhi sinyal, kirim share location agar kami cek titik pemasangan modem yang paling baik.',
      },
    ],
    nearbySlugs: ['pasar-minggu', 'cilandak', 'pesanggrahan'],
  },
  {
    slug: 'kebayoran-baru',
    name: 'Kebayoran Baru',
    kodePos: '12110–12190',
    kelurahan: [
      { name: 'Selong', kodePos: '12110' },
      { name: 'Gunung', kodePos: '12120' },
      { name: 'Kramat Pela', kodePos: '12130' },
      { name: 'Gandaria Utara', kodePos: '12140' },
      { name: 'Cipete Utara', kodePos: '12150' },
      { name: 'Pulo', kodePos: '12160' },
      { name: 'Melawai', kodePos: '12160' },
      { name: 'Petogogan', kodePos: '12170' },
      { name: 'Rawa Barat', kodePos: '12180' },
      { name: 'Senayan', kodePos: '12190' },
    ],
    character: 'Pusat bisnis, apartemen & kuliner',
    tagline: 'Apartemen, rumah & usaha di Blok M, Senopati & Gandaria',
    summary:
      'Kebayoran Baru mencakup Selong, Gunung, Kramat Pela, Gandaria Utara, Cipete Utara, Pulo, Melawai, Petogogan, Rawa Barat, dan Senayan—kawasan pusat bisnis, apartemen, kuliner, dan hunian mapan di Jakarta Selatan.',
    localNote:
      'Dari apartemen dan kos di sekitar Blok M, Senopati, dan Senayan sampai rumah serta kafe di Gandaria dan Cipete Utara, banyak bangunan yang tidak mengizinkan penarikan kabel baru. XL SATU FWA cukup colok listrik dan langsung aktif setelah proses aktivasi.',
    popularUseCase: 'Apartemen, kos & studio kreatif',
    useCases: [
      {
        title: 'Apartemen & kos sekitar Blok M dan Senayan',
        description:
          'Tanpa izin renovasi gedung; modem bisa ditempatkan dekat jendela unit untuk menangkap sinyal terbaik.',
      },
      {
        title: 'Kafe, resto & studio di Senopati dan Petogogan',
        description:
          'Pas untuk kasir online, WiFi pelanggan, dan operasional usaha tanpa membongkar interior.',
      },
      {
        title: 'Rumah keluarga di Gandaria Utara dan Rawa Barat',
        description:
          'Internet unlimited untuk WFH, meeting video, dan hiburan keluarga.',
      },
    ],
    localAreas: [
      { name: 'Blok M & Melawai', note: 'Pusat kuliner & belanja' },
      { name: 'Senopati', note: 'Kafe, studio & kantor kreatif' },
      { name: 'Senayan', note: 'Apartemen & perkantoran' },
      { name: 'Gandaria Utara', note: 'Hunian & ruko' },
      { name: 'Cipete Utara', note: 'Rumah & kos' },
      { name: 'Pulo & Petogogan', note: 'Hunian padat' },
    ],
    signalNote:
      'Di Kebayoran Baru, gedung tinggi dan apartemen di Blok M, Senayan, dan Senopati bisa menghalangi sinyal di lantai bawah. Sebutkan lantai, nomor unit, dan arah jendela saat kirim share location agar estimasi lebih akurat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Kebayoran Baru Jaksel | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Kebayoran Baru, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Blok M, Senopati, Senayan & Gandaria via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di apartemen Kebayoran Baru?',
        answer:
          'Bisa, selama sinyal di unit mencukupi dan tidak melanggar aturan gedung. Karena tidak ada penarikan kabel atau bor dinding, pemasangan lebih praktis untuk unit apartemen dan kos.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Kebayoran Baru?',
        answer:
          'Kebayoran Baru terdiri dari Selong, Gunung, Kramat Pela, Gandaria Utara, Cipete Utara, Pulo, Melawai, Petogogan, Rawa Barat, dan Senayan.',
      },
      {
        question: 'Cocok untuk kafe atau studio di Senopati?',
        answer:
          'Cocok untuk kasir digital, CCTV, dan WiFi pelanggan. Untuk usaha dengan banyak pengunjung, paket 100 Mbps lebih nyaman agar koneksi tetap lancar.',
      },
      {
        question: 'Bagaimana cara cek sinyal di Kebayoran Baru?',
        answer:
          'Kirim alamat lengkap, nama gedung, lantai, dan nomor unit via WhatsApp. Kami cek kualitas sinyal di sekitar titik tersebut sebelum kamu mendaftar.',
      },
    ],
    nearbySlugs: ['kebayoran-lama', 'cilandak', 'setiabudi', 'mampang-prapatan'],
  },
  {
    slug: 'kebayoran-lama',
    name: 'Kebayoran Lama',
    kodePos: '12210–12310',
    kelurahan: [
      { name: 'Grogol Utara', kodePos: '12210' },
      { name: 'Grogol Selatan', kodePos: '12220' },
      { name: 'Cipulir', kodePos: '12230' },
      { name: 'Kebayoran Lama Utara', kodePos: '12240' },
      { name: 'Kebayoran Lama Selatan', kodePos: '12240' },
      { name: 'Pondok Pinang', kodePos: '12310' },
    ],
    character: 'Hunian padat & kawasan pasar',
    tagline: 'Rumah, kos & usaha di Pondok Pinang, Cipulir & Permata Hijau',
    summary:
      'Kebayoran Lama meliputi Grogol Utara, Grogol Selatan, Cipulir, Kebayoran Lama Utara, Kebayoran Lama Selatan, dan Pondok Pinang—kawasan hunian padat, pasar, dan bisnis kuliner di barat Jakarta Selatan.',
    localNote:
      'Dari rumah dan kontrakan di Cipulir dan Grogol sampai kos serta apartemen di sekitar Pondok Pinang dan Permata Hijau, kebutuhan internet stabil untuk kerja dan usaha terus meningkat. XL SATU FWA hadir sebagai solusi tanpa tarik kabel, terutama di gang sempit dan bangunan lama.',
    popularUseCase: 'Rumah tinggal, kos & usaha',
    useCases: [
      {
        title: 'Rumah & kontrakan di Cipulir dan Grogol Selatan',
        description:
          'Internet unlimited untuk keluarga tanpa menunggu jaringan fiber masuk ke gang.',
      },
      {
        title: 'Kos & apartemen sekitar Pondok Pinang dan Permata Hijau',
        description:
          'Praktis untuk penghuni yang butuh WiFi siap pakai tanpa instalasi kabel.',
      },
      {
        title: 'Ruko & UMKM di sekitar pasar dan Jl. Kebayoran Lama',
        description:
          'Untuk kasir digital, QRIS, CCTV, dan WiFi pelanggan tanpa menutup toko saat pemasangan.',
      },
    ],
    localAreas: [
      { name: 'Pondok Pinang', note: 'Perumahan & apartemen' },
      { name: 'Permata Hijau', note: 'Kos & hunian' },
      { name: 'Cipulir', note: 'Pasar & ruko' },
      { name: 'Grogol Utara', note: 'Hunian padat' },
      { name: 'Grogol Selatan', note: 'Rumah & kontrakan' },
      { name: 'Kebayoran Lama', note: 'Pusat kecamatan & ruko' },
    ],
    signalNote:
      'Bangunan rapat dan gang sempit di Cipulir serta Grogol bisa meredam sinyal di lantai bawah. Kirim share location dan posisi lantai agar kami bisa merekomendasikan penempatan modem, misalnya di lantai atas atau dekat jendela.',
    metaTitle: 'Pasang WiFi XL SATU FWA Kebayoran Lama Jaksel | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Kebayoran Lama, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Pondok Pinang, Cipulir, Grogol & Permata Hijau via WA.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA menjangkau gang sempit di Cipulir?',
        answer:
          'Kami cek dulu sinyal di titik rumah. Jika sinyal di lantai bawah kurang kuat, modem bisa ditempatkan di dekat jendela atau lantai atas selama masih dalam satu unit.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Kebayoran Lama?',
        answer:
          'Kecamatan Kebayoran Lama terdiri dari Cipulir, Grogol Selatan, Grogol Utara, Kebayoran Lama Selatan, Kebayoran Lama Utara, dan Pondok Pinang.',
      },
      {
        question: 'Cocok untuk usaha di sekitar Cipulir?',
        answer:
          'Cocok untuk ruko dan UMKM yang butuh kasir online, CCTV, dan WiFi pelanggan. Paket 50 Mbps cukup untuk usaha kecil, 100 Mbps untuk pemakaian lebih ramai.',
      },
      {
        question: 'Apakah bisa untuk kos di dekat Stasiun Kebayoran?',
        answer:
          'Bisa selama sinyal di lokasi kuat. Kirim nama jalan dan patokan terdekat agar kami bisa cek kebutuhan pemasangan.',
      },
    ],
    nearbySlugs: ['kebayoran-baru', 'cilandak', 'pesanggrahan'],
  },
  {
    slug: 'mampang-prapatan',
    name: 'Mampang Prapatan',
    kodePos: '12710–12790',
    kelurahan: [
      { name: 'Kuningan Barat', kodePos: '12710' },
      { name: 'Pela Mampang', kodePos: '12720' },
      { name: 'Bangka', kodePos: '12730' },
      { name: 'Tegal Parang', kodePos: '12790' },
      { name: 'Mampang Prapatan', kodePos: '12790' },
    ],
    character: 'Kemang, kafe & hunian kota',
    tagline: 'Kafe, kos & rumah di Kemang, Bangka & Tegal Parang',
    summary:
      'Mampang Prapatan meliputi Bangka, Kuningan Barat, Mampang Prapatan, Pela Mampang, dan Tegal Parang—kawasan hunian, kafe, dan usaha di sekitar Kemang serta koridor Mampang–Kuningan di Jakarta Selatan.',
    localNote:
      'Dari kafe dan resto di Kemang sampai kos, apartemen, dan rumah di Bangka serta Tegal Parang, koneksi cepat tanpa menunggu penarikan kabel sangat membantu. XL SATU FWA cukup dicolok ke listrik, cocok untuk bangunan yang interiornya tidak ingin diubah.',
    popularUseCase: 'Kafe, kos & rumah tinggal',
    useCases: [
      {
        title: 'Kafe & resto di Kemang dan Pela Mampang',
        description:
          'Untuk WiFi pelanggan, kasir digital, dan CCTV tanpa membongkar interior atau menunggu teknisi kabel.',
      },
      {
        title: 'Kos & apartemen di Mampang Prapatan dan Kuningan Barat',
        description:
          'WiFi siap pakai untuk pekerja dan mahasiswa dengan proses aktivasi cepat.',
      },
      {
        title: 'Rumah keluarga di Bangka dan Tegal Parang',
        description:
          'Internet unlimited untuk WFH, meeting video, dan hiburan keluarga.',
      },
    ],
    localAreas: [
      { name: 'Kemang', note: 'Kafe, resto & hunian' },
      { name: 'Pela Mampang', note: 'Rumah & usaha' },
      { name: 'Bangka', note: 'Hunian & kos' },
      { name: 'Tegal Parang', note: 'Perumahan & kontrakan' },
      { name: 'Kuningan Barat', note: 'Kos & kantor kecil' },
      { name: 'Mampang Prapatan', note: 'Pusat kecamatan' },
    ],
    signalNote:
      'Bangunan rapat dan blok dalam di Kemang serta Mampang bisa membuat sinyal berbeda antarunit. Kirim share location, nomor lantai, dan patokan jalan agar kami bisa cek titik modem yang paling stabil.',
    metaTitle: 'Pasang WiFi XL SATU FWA Mampang Prapatan Jaksel | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Mampang Prapatan, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Kemang, Bangka, Tegal Parang & Kuningan Barat via WA.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di kafe Kemang?',
        answer:
          'Bisa. Untuk kafe dengan banyak pengunjung, kami sarankan paket 100 Mbps agar WiFi pelanggan, kasir, dan CCTV tetap lancar. Pemasangan tidak perlu membongkar interior.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Mampang Prapatan?',
        answer:
          'Kecamatan Mampang Prapatan terdiri dari Bangka, Kuningan Barat, Mampang Prapatan, Pela Mampang, dan Tegal Parang.',
      },
      {
        question: 'Apakah tersedia untuk kos di Mampang?',
        answer:
          'Kami melayani pengecekan sinyal di seluruh kelurahan Mampang Prapatan. Ketersediaan pemasangan mengikuti hasil cek sinyal di alamat.',
      },
      {
        question: 'Bagaimana cara mendaftar?',
        answer:
          'Kirim alamat atau share location via WhatsApp. Setelah cek sinyal, kami infokan paket, promo, dan jadwal pemasangan.',
      },
    ],
    nearbySlugs: ['setiabudi', 'kebayoran-baru', 'pancoran'],
  },
  {
    slug: 'pancoran',
    name: 'Pancoran',
    kodePos: '12740–12780',
    kelurahan: [
      { name: 'Kalibata', kodePos: '12740' },
      { name: 'Rawajati', kodePos: '12750' },
      { name: 'Duren Tiga', kodePos: '12760' },
      { name: 'Cikoko', kodePos: '12770' },
      { name: 'Pengadegan', kodePos: '12770' },
      { name: 'Pancoran', kodePos: '12780' },
    ],
    character: 'Apartemen Kalibata & hunian kota',
    tagline: 'Apartemen, kos & WFH di Kalibata, Pancoran & Duren Tiga',
    summary:
      'Pancoran meliputi Cikoko, Duren Tiga, Kalibata, Pancoran, Pengadegan, dan Rawajati—kawasan apartemen, perumahan, dan kos dengan akses ke Stasiun Kalibata dan koridor Jl. Raya Pasar Minggu.',
    localNote:
      'Dari apartemen di Kalibata dan Cikoko sampai rumah serta kontrakan di Duren Tiga dan Rawajati, banyak penghuni butuh koneksi cepat tanpa menunggu instalasi kabel gedung. XL SATU FWA bisa jadi koneksi utama atau cadangan dengan pemasangan yang praktis.',
    popularUseCase: 'Apartemen Kalibata, kos & WFH',
    useCases: [
      {
        title: 'Apartemen & kos di Kalibata dan Cikoko',
        description:
          'Tidak perlu izin tarik kabel; modem cukup ditempatkan dekat jendela unit untuk sinyal terbaik.',
      },
      {
        title: 'Rumah keluarga di Duren Tiga dan Pancoran',
        description:
          'Internet unlimited untuk WFH, sekolah online, dan streaming beberapa perangkat.',
      },
      {
        title: 'Kontrakan & kos di Rawajati dan Pengadegan',
        description:
          'Praktis untuk pekerja komuter yang butuh WiFi siap pakai tanpa renovasi.',
      },
    ],
    localAreas: [
      { name: 'Kalibata', note: 'Apartemen & Stasiun Kalibata' },
      { name: 'Cikoko', note: 'Hunian & ruko' },
      { name: 'Duren Tiga', note: 'Perumahan & kontrakan' },
      { name: 'Pancoran', note: 'Pusat kecamatan & ruko' },
      { name: 'Rawajati', note: 'Hunian & usaha' },
      { name: 'Pengadegan', note: 'Kontrakan & kos' },
    ],
    signalNote:
      'Di Pancoran, gedung apartemen dan bangunan di sepanjang Jl. Raya Pasar Minggu bisa memengaruhi sinyal di lantai bawah. Kirim nama gedung, lantai, dan nomor unit agar kami bisa estimasi penempatan modem.',
    metaTitle: 'Pasang WiFi XL SATU FWA Pancoran Jaksel | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Pancoran, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Kalibata, Cikoko, Duren Tiga & Rawajati via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di apartemen Kalibata?',
        answer:
          'Bisa, selama sinyal di unit mencukupi. Pemasangan tidak perlu tarik kabel atau bor dinding, jadi lebih mudah untuk penghuni apartemen dan kos.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Pancoran?',
        answer:
          'Kecamatan Pancoran terdiri dari Cikoko, Duren Tiga, Kalibata, Pancoran, Pengadegan, dan Rawajati.',
      },
      {
        question: 'Apakah bisa untuk rumah yang sudah pakai WiFi kabel?',
        answer:
          'Bisa. XL SATU FWA dapat menjadi koneksi utama atau cadangan saat internet kabel gangguan, tanpa perlu membongkar instalasi lama.',
      },
      {
        question: 'Berapa lama proses pemasangan di Pancoran?',
        answer:
          'Setelah pembayaran awal terverifikasi dan perangkat siap, teknisi menghubungi untuk menjadwalkan pemasangan. Lamanya bergantung antrean dan hasil cek sinyal.',
      },
    ],
    nearbySlugs: ['mampang-prapatan', 'setiabudi', 'pasar-minggu'],
  },
  {
    slug: 'pasar-minggu',
    name: 'Pasar Minggu',
    kodePos: '12510–12560',
    kelurahan: [
      { name: 'Pejaten Barat', kodePos: '12510' },
      { name: 'Pejaten Timur', kodePos: '12510' },
      { name: 'Pasar Minggu', kodePos: '12520' },
      { name: 'Kebagusan', kodePos: '12520' },
      { name: 'Jati Padang', kodePos: '12540' },
      { name: 'Ragunan', kodePos: '12550' },
      { name: 'Cilandak Timur', kodePos: '12560' },
    ],
    character: 'Pasar, sekolah & hunian keluarga',
    tagline: 'Rumah keluarga, kos & usaha sekitar Pejaten & Ragunan',
    summary:
      'Pasar Minggu meliputi Pejaten Barat, Pejaten Timur, Pasar Minggu, Kebagusan, Jati Padang, Ragunan, dan Cilandak Timur—kawasan hunian keluarga dengan akses ke Stasiun Pasar Minggu dan kawasan Ragunan.',
    localNote:
      'Dari perumahan di Pejaten dan Kebagusan sampai kos serta ruko di sekitar Pasar Minggu dan Jati Padang, banyak bangunan yang sudah lama berdiri dan tidak ingin renovasi. XL SATU FWA memberi internet unlimited tanpa tarik kabel, cocok untuk keluarga, kos, dan usaha.',
    popularUseCase: 'Rumah keluarga, kos & usaha',
    useCases: [
      {
        title: 'Rumah keluarga di Pejaten dan Kebagusan',
        description:
          'Untuk belajar online, WFH, dan streaming tanpa kuota terbatas.',
      },
      {
        title: 'Kos & kontrakan di Jati Padang dan Cilandak Timur',
        description:
          'WiFi siap pakai untuk mahasiswa dan pekerja tanpa instalasi kabel.',
      },
      {
        title: 'Ruko & usaha di sekitar Pasar Minggu',
        description:
          'Mendukung kasir digital, CCTV, dan WiFi pelanggan dengan koneksi stabil.',
      },
    ],
    localAreas: [
      { name: 'Pejaten Barat', note: 'Perumahan & sekolah' },
      { name: 'Pejaten Timur', note: 'Hunian & usaha' },
      { name: 'Pasar Minggu', note: 'Stasiun & ruko' },
      { name: 'Kebagusan', note: 'Rumah keluarga' },
      { name: 'Jati Padang', note: 'Kos & kontrakan' },
      { name: 'Ragunan', note: 'Hunian & akses wisata' },
      { name: 'Cilandak Timur', note: 'Perumahan & kos' },
    ],
    signalNote:
      'Perumahan di Pejaten dan Kebagusan banyak dikelilingi pepohonan, sedangkan ruko di sekitar Pasar Minggu rapat dan bertingkat. Kirim share location agar kami bisa cek sinyal di titik yang direncanakan untuk modem.',
    metaTitle: 'Pasang WiFi XL SATU FWA Pasar Minggu Jaksel | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Pasar Minggu, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Pejaten, Kebagusan, Ragunan & Jati Padang via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Pejaten dan Ragunan?',
        answer:
          'Kami melayani pengecekan sinyal di seluruh kelurahan Pasar Minggu, termasuk Pejaten Barat, Pejaten Timur, Kebagusan, Jati Padang, Ragunan, Cilandak Timur, dan Pasar Minggu.',
      },
      {
        question: 'Cocok untuk rumah keluarga di Pasar Minggu?',
        answer:
          'Cocok. Paket 50 Mbps cukup untuk 2–4 perangkat, sedangkan 100 Mbps lebih nyaman jika ada WFH, belajar online, dan streaming bersamaan.',
      },
      {
        question: 'Apakah bisa dipasang di rumah lama tanpa renovasi?',
        answer:
          'Bisa. Pemasangan FWA tidak perlu tarik kabel atau bor dinding, jadi tidak mengubah bangunan lama.',
      },
      {
        question: 'Bagaimana cara cek jaringan di Pasar Minggu?',
        answer:
          'Kirim alamat lengkap atau share location via WhatsApp. Kami cek sinyal di titik alamat dan infokan paket sebelum pembayaran.',
      },
    ],
    nearbySlugs: ['pancoran', 'jagakarsa', 'cilandak'],
  },
  {
    slug: 'pesanggrahan',
    name: 'Pesanggrahan',
    kodePos: '12250–12330',
    kelurahan: [
      { name: 'Ulujami', kodePos: '12250' },
      { name: 'Petukangan Utara', kodePos: '12260' },
      { name: 'Petukangan Selatan', kodePos: '12270' },
      { name: 'Pesanggrahan', kodePos: '12320' },
      { name: 'Bintaro', kodePos: '12330' },
    ],
    character: 'Perumahan barat daya & Bintaro',
    tagline: 'Rumah keluarga, kontrakan & usaha di Bintaro, Ulujami & Petukangan',
    summary:
      'Pesanggrahan meliputi Bintaro, Pesanggrahan, Petukangan Selatan, Petukangan Utara, dan Ulujami—kawasan perumahan dan hunian keluarga di barat daya Jakarta Selatan yang berbatasan dengan Tangerang Selatan.',
    localNote:
      'Dari perumahan di Bintaro dan Petukangan sampai kontrakan serta usaha rumahan di Ulujami, warga banyak yang memilih rumah di Jaksel tetapi bekerja di Jakarta pusat atau Tangsel. XL SATU FWA memberi koneksi unlimited tanpa tarik kabel untuk rumah dan usaha.',
    popularUseCase: 'Rumah keluarga, kontrakan & UMKM',
    useCases: [
      {
        title: 'Perumahan & cluster di Bintaro dan Pesanggrahan',
        description:
          'Alternatif cepat saat slot fiber di blok rumah penuh atau belum tersedia.',
      },
      {
        title: 'Kontrakan & kos di Ulujami dan Petukangan',
        description:
          'WiFi siap pakai untuk pekerja komuter tanpa instalasi kabel.',
      },
      {
        title: 'UMKM & toko online di Petukangan',
        description:
          'Untuk transaksi online, chat pelanggan, dan CCTV dengan koneksi stabil.',
      },
    ],
    localAreas: [
      { name: 'Bintaro', note: 'Perumahan & cluster' },
      { name: 'Pesanggrahan', note: 'Hunian keluarga' },
      { name: 'Petukangan Utara', note: 'Rumah & UMKM' },
      { name: 'Petukangan Selatan', note: 'Kontrakan & rumah' },
      { name: 'Ulujami', note: 'Hunian & usaha rumahan' },
    ],
    signalNote:
      'Pesanggrahan berada di perbatasan Jakarta Selatan dan Tangerang Selatan, sehingga kualitas sinyal bisa berbeda antarblok perumahan. Sertakan nama jalan, blok, dan nomor rumah saat kirim alamat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Pesanggrahan Jaksel | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Pesanggrahan, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Bintaro, Petukangan & Ulujami via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Bintaro wilayah Jakarta Selatan?',
        answer:
          'Kami melayani pengecekan sinyal di Kelurahan Bintaro, Pesanggrahan. Kirim nama sektor, blok, dan nomor rumah agar pengecekan lebih akurat karena berbatasan dengan Tangsel.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Pesanggrahan?',
        answer:
          'Kecamatan Pesanggrahan terdiri dari Bintaro, Pesanggrahan, Petukangan Selatan, Petukangan Utara, dan Ulujami.',
      },
      {
        question: 'Apakah bisa dipasang di rumah yang belum ada fiber?',
        answer:
          'Bisa. FWA tidak membutuhkan jaringan kabel ke rumah. Selama sinyal XL kuat di lokasi, layanan bisa diaktifkan tanpa menunggu fiber.',
      },
      {
        question: 'Apakah cocok untuk usaha rumahan?',
        answer:
          'Cocok untuk toko online, kasir digital, CCTV, dan WiFi pelanggan. Kami bantu rekomendasikan paket 50 atau 100 Mbps sesuai jumlah perangkat.',
      },
    ],
    nearbySlugs: ['kebayoran-lama', 'cilandak', 'jagakarsa'],
  },
  {
    slug: 'setiabudi',
    name: 'Setiabudi',
    kodePos: '12910–12980',
    kelurahan: [
      { name: 'Setiabudi', kodePos: '12910' },
      { name: 'Karet', kodePos: '12920' },
      { name: 'Karet Semanggi', kodePos: '12930' },
      { name: 'Karet Kuningan', kodePos: '12940' },
      { name: 'Kuningan Timur', kodePos: '12950' },
      { name: 'Menteng Atas', kodePos: '12960' },
      { name: 'Pasar Manggis', kodePos: '12970' },
      { name: 'Guntur', kodePos: '12980' },
    ],
    character: 'Mega Kuningan, apartemen & perkantoran',
    tagline: 'Apartemen, kos karyawan & kantor di Kuningan, Karet & Menteng Atas',
    summary:
      'Setiabudi meliputi Guntur, Karet, Karet Kuningan, Karet Semanggi, Kuningan Timur, Menteng Atas, Pasar Manggis, dan Setiabudi—kawasan apartemen, perkantoran, dan kos karyawan di sekitar Mega Kuningan dan koridor Sudirman–Kuningan.',
    localNote:
      'Dari apartemen dan kos karyawan di Karet serta Mega Kuningan sampai kantor kecil dan rumah di Menteng Atas, kebutuhan koneksi cepat dan praktis sangat tinggi. XL SATU FWA tidak perlu tarik kabel atau izin renovasi, cocok untuk unit apartemen dan ruang usaha.',
    popularUseCase: 'Apartemen, kos karyawan & kantor',
    useCases: [
      {
        title: 'Apartemen & kos karyawan di Karet dan Mega Kuningan',
        description:
          'Cukup colok listrik, tanpa mengubah instalasi gedung. Posisi modem di dekat jendela membantu menangkap sinyal.',
      },
      {
        title: 'Kantor kecil & studio di Kuningan',
        description:
          'Untuk meeting video, kasir digital, dan CCTV dengan koneksi unlimited.',
      },
      {
        title: 'Rumah & kontrakan di Menteng Atas dan Pasar Manggis',
        description:
          'Internet stabil untuk WFH dan keluarga tanpa menunggu penarikan kabel.',
      },
    ],
    localAreas: [
      { name: 'Mega Kuningan', note: 'Perkantoran & apartemen' },
      { name: 'Karet', note: 'Apartemen & kos' },
      { name: 'Karet Semanggi', note: 'Kos & kantor' },
      { name: 'Setiabudi', note: 'Hunian & usaha' },
      { name: 'Menteng Atas', note: 'Rumah & kontrakan' },
      { name: 'Pasar Manggis', note: 'Kos & ruko' },
      { name: 'Guntur', note: 'Hunian & usaha' },
      { name: 'Kuningan Timur', note: 'Apartemen & kantor' },
    ],
    signalNote:
      'Di Setiabudi, bangunan tinggi di Mega Kuningan dan sekitar Sudirman bisa menghalangi sinyal di lantai rendah. Sebutkan lantai, nomor unit, dan arah jendela saat mengirim share location agar kami bisa cek titik terbaik.',
    metaTitle: 'Pasang WiFi XL SATU FWA Setiabudi Jaksel | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Setiabudi, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Kuningan, Karet, Menteng Atas & Pasar Manggis via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di apartemen Setiabudi?',
        answer:
          'Bisa, selama sinyal di unit mencukupi. FWA tidak memerlukan penarikan kabel atau bor dinding, sehingga lebih praktis untuk apartemen dan kos.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Setiabudi?',
        answer:
          'Kecamatan Setiabudi terdiri dari Guntur, Karet, Karet Kuningan, Karet Semanggi, Kuningan Timur, Menteng Atas, Pasar Manggis, dan Setiabudi.',
      },
      {
        question: 'Cocok untuk kantor kecil di Kuningan?',
        answer:
          'Cocok untuk kantor kecil atau studio dengan beberapa perangkat. Paket 100 Mbps lebih disarankan jika banyak meeting video dan pemakaian bersamaan.',
      },
      {
        question: 'Apakah bisa dipasang di kos karyawan?',
        answer:
          'Bisa. Pemilik kos bisa memasang satu koneksi unlimited untuk dibagi ke penghuni, dengan pengecekan sinyal terlebih dahulu di lokasi.',
      },
    ],
    nearbySlugs: ['tebet', 'mampang-prapatan', 'pancoran', 'kebayoran-baru'],
  },
  {
    slug: 'tebet',
    name: 'Tebet',
    kodePos: '12810–12870',
    kelurahan: [
      { name: 'Tebet Barat', kodePos: '12810' },
      { name: 'Tebet Timur', kodePos: '12820' },
      { name: 'Kebon Baru', kodePos: '12830' },
      { name: 'Bukit Duri', kodePos: '12840' },
      { name: 'Manggarai', kodePos: '12850' },
      { name: 'Manggarai Selatan', kodePos: '12860' },
      { name: 'Menteng Dalam', kodePos: '12870' },
    ],
    character: 'Rumah lama, kuliner & kos',
    tagline: 'Rumah, kos & ruko kuliner di Tebet Barat, Tebet Timur & Manggarai',
    summary:
      'Tebet meliputi Tebet Barat, Tebet Timur, Kebon Baru, Bukit Duri, Manggarai, Manggarai Selatan, dan Menteng Dalam—kawasan hunian mapan dengan banyak rumah lama, kos, dan usaha kuliner di Jakarta Selatan.',
    localNote:
      'Dari rumah lama dan kontrakan di Tebet Barat, Tebet Timur, dan Bukit Duri sampai kos serta ruko kuliner di Manggarai dan Menteng Dalam, banyak bangunan yang tidak ingin dibongkar untuk tarik kabel. XL SATU FWA hadir sebagai solusi internet unlimited tanpa kabel.',
    popularUseCase: 'Kos karyawan, rumah & ruko kuliner',
    useCases: [
      {
        title: 'Rumah lama & kontrakan di Tebet Barat dan Bukit Duri',
        description:
          'Internet unlimited tanpa renovasi, cocok untuk keluarga dan pekerja WFH.',
      },
      {
        title: 'Ruko kuliner & usaha di Tebet Timur dan Manggarai',
        description:
          'Untuk kasir digital, QRIS, CCTV, dan WiFi pelanggan tanpa menutup usaha saat pemasangan.',
      },
      {
        title: 'Kos & hunian di Menteng Dalam dan Kebon Baru',
        description:
          'WiFi siap pakai untuk pekerja yang butuh koneksi stabil di dekat stasiun.',
      },
    ],
    localAreas: [
      { name: 'Tebet Barat', note: 'Rumah & ruko kuliner' },
      { name: 'Tebet Timur', note: 'Hunian & usaha' },
      { name: 'Manggarai', note: 'Stasiun & kos' },
      { name: 'Bukit Duri', note: 'Rumah & kontrakan' },
      { name: 'Menteng Dalam', note: 'Kos & rumah' },
      { name: 'Kebon Baru', note: 'Hunian padat' },
      { name: 'Manggarai Selatan', note: 'Rumah & usaha' },
      { name: 'Stasiun Tebet & Jl. Tebet Raya', note: 'Kos, ruko & akses KRL' },
      { name: 'Jl. Dr. Saharjo', note: 'Ruko, kantor & hunian' },
    ],
    signalNote:
      'Di Tebet, gang sempit dan bangunan rapat di sekitar Manggarai serta Bukit Duri bisa meredam sinyal di lantai bawah. Kirim share location dan nomor lantai agar kami bisa menilai kebutuhan penempatan modem.',
    metaTitle: 'Pasang WiFi XL SATU FWA Tebet Jaksel | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Tebet, Jakarta Selatan tanpa tarik kabel. Cek sinyal gratis di Tebet Barat, Tebet Timur, Manggarai & Menteng Dalam via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Tebet Barat dan Tebet Timur?',
        answer:
          'Kami melayani pengecekan sinyal di seluruh kelurahan Tebet, termasuk Tebet Barat, Tebet Timur, Kebon Baru, Bukit Duri, Manggarai, Manggarai Selatan, dan Menteng Dalam.',
      },
      {
        question: 'Cocok untuk usaha kuliner di Tebet?',
        answer:
          'Cocok untuk kasir digital, QRIS, CCTV, dan WiFi pelanggan. Untuk tempat yang ramai, pilih paket 100 Mbps agar koneksi tetap lancar.',
      },
      {
        question: 'Apakah bisa dipasang di rumah lama tanpa renovasi?',
        answer:
          'Bisa. Pemasangan FWA tidak perlu tarik kabel atau bor dinding, sehingga cocok untuk rumah lama dan kontrakan.',
      },
      {
        question: 'Berapa lama proses pemasangan di Tebet?',
        answer:
          'Setelah pembayaran awal terverifikasi dan perangkat siap, teknisi menghubungi untuk menjadwalkan pemasangan sesuai antrean dan hasil cek sinyal.',
      },
      {
        question: 'Apakah bisa pasang WiFi di kos sekitar Stasiun Tebet dan Jl. Tebet Raya?',
        answer:
          'Bisa dicek. Kos dan kontrakan di sekitar Stasiun Tebet, Jl. Tebet Raya, dan Jl. Dr. Saharjo sering memakai XL SATU FWA karena tidak perlu izin bor atau tarik kabel. Kirim nama jalan, nomor bangunan, dan lantai kamar agar posisi modem bisa disarankan dengan tepat.',
      },
      {
        question: 'Berapa paket yang cocok untuk ruko kuliner di Tebet?',
        answer:
          'Untuk ruko kuliner dengan kasir digital, QRIS, CCTV, dan WiFi pelanggan, paket 100 Mbps lebih nyaman. Jika hanya dipakai satu atau dua perangkat, paket 50 Mbps sudah cukup selama sinyal di titik ruko kuat.',
      },
    ],
    nearbySlugs: ['setiabudi', 'pancoran', 'pasar-minggu'],
  },
];

export const jakselKecamatanBySlug = new Map(jakselKecamatan.map((item) => [item.slug, item]));

export function getJakselKecamatan(slug: string): JakselKecamatan | undefined {
  return jakselKecamatanBySlug.get(slug);
}

export function getJakselKecamatanPath(slug: string): string {
  return `/area/jakarta-selatan/${slug}/`;
}

export function getNearbyJakselKecamatan(item: JakselKecamatan): JakselKecamatan[] {
  return item.nearbySlugs
    .map((slug) => jakselKecamatanBySlug.get(slug))
    .filter((nearby): nearby is JakselKecamatan => Boolean(nearby));
}

export const jakselKelurahanCount = jakselKecamatan.reduce((total, item) => total + item.kelurahan.length, 0);
