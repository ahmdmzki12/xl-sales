import type { FaqItem } from './faqs';

export interface DepokKelurahan {
  name: string;
  kodePos: string;
}

export interface DepokUseCase {
  title: string;
  description: string;
}

export interface DepokLocalArea {
  name: string;
  note: string;
}

export interface DepokKecamatan {
  slug: string;
  name: string;
  kodePos: string;
  kelurahan: DepokKelurahan[];
  character: string;
  tagline: string;
  summary: string;
  localNote: string;
  popularUseCase: string;
  useCases: DepokUseCase[];
  localAreas: DepokLocalArea[];
  signalNote: string;
  metaTitle: string;
  metaDescription: string;
  faqs: FaqItem[];
  nearbySlugs: string[];
}

/**
 * Data 11 kecamatan di Kota Depok beserta 63 kelurahan.
 * Dipakai untuk silo SEO lokal /area/depok/ dan /area/depok/<kecamatan>/.
 * Kode pos mengikuti data Pos Indonesia / Kemendagri.
 */
export const depokKecamatan: DepokKecamatan[] = [
  {
    slug: 'beji',
    name: 'Beji',
    kodePos: '16421–16426',
    kelurahan: [
      { name: 'Beji', kodePos: '16421' },
      { name: 'Beji Timur', kodePos: '16422' },
      { name: 'Kemiri Muka', kodePos: '16423' },
      { name: 'Kukusan', kodePos: '16425' },
      { name: 'Pondok Cina', kodePos: '16424' },
      { name: 'Tanah Baru', kodePos: '16426' },
    ],
    character: 'Kawasan kampus & hunian padat',
    tagline: 'Kos mahasiswa, apartemen & WFH sekitar Margonda',
    summary:
      'Beji adalah kawasan paling ramai di Depok untuk hunian mahasiswa, kos, dan apartemen di sepanjang Margonda Raya hingga sekitar kampus UI.',
    localNote:
      'Dari Kukusan dan Pondok Cina sampai Tanah Baru, banyak kos dan kontrakan yang tidak mengizinkan bor tembok atau tarik kabel baru. WiFi XL SATU FWA cukup dicolok ke listrik, jadi cocok untuk kamar kos, unit apartemen, kafe, dan rumah yang butuh internet cepat tanpa menunggu instalasi fiber.',
    popularUseCase: 'Kos mahasiswa, apartemen, kafe & WFH',
    useCases: [
      {
        title: 'Kos & apartemen sekitar Margonda',
        description:
          'Tidak perlu izin bor atau tarik kabel dari pengelola gedung. Modem bisa ditempatkan dekat jendela unit untuk menangkap sinyal terbaik.',
      },
      {
        title: 'Rumah & WFH di Tanah Baru dan Kemiri Muka',
        description:
          'Koneksi unlimited 50–100 Mbps cukup untuk meeting, kelas online, dan streaming beberapa perangkat sekaligus.',
      },
      {
        title: 'Kafe & usaha di Pondok Cina',
        description:
          'Aktivasi cepat tanpa membongkar interior, pas untuk kasir online, CCTV, dan WiFi pelanggan.',
      },
    ],
    localAreas: [
      { name: 'Margonda Raya', note: 'Koridor kos, kafe & ruko' },
      { name: 'Kawasan UI Depok', note: 'Kos mahasiswa & apartemen' },
      { name: 'Stasiun Pondok Cina', note: 'Akses KRL & hunian sekitar' },
      { name: 'Kukusan', note: 'Kampung kos & kontrakan' },
      { name: 'Tanah Baru', note: 'Perumahan & rumah keluarga' },
      { name: 'Kemiri Muka', note: 'Hunian dekat kampus' },
    ],
    signalNote:
      'Di Beji, sinyal paling perlu dicek di lantai atas kos, unit apartemen yang tertutup gedung, dan ruko di gang sempit sekitar Margonda. Kirim titik lokasi atau nomor lantai agar kami bisa estimasi penempatan modem yang tepat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Beji Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Beji, Depok tanpa tarik kabel. Cek sinyal gratis di Kukusan, Pondok Cina, Kemiri Muka, Tanah Baru & sekitarnya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di kos atau apartemen sekitar Margonda?',
        answer:
          'Bisa, selama sinyal di titik pemasangan mencukupi. Karena tidak perlu tarik kabel atau bor tembok, pemasangan cocok untuk kos dan unit apartemen. Kirim nama gedung, lantai, dan nomor unit lewat WhatsApp untuk kami cek.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Beji yang bisa dicek sinyalnya?',
        answer:
          'Kami melayani pengecekan di Beji, Beji Timur, Kemiri Muka, Kukusan, Pondok Cina, dan Tanah Baru. Kualitas sinyal tetap perlu dikonfirmasi di titik alamat karena kondisi bangunan bisa berbeda.',
      },
      {
        question: 'Apakah cocok untuk kafe atau usaha kecil di Pondok Cina?',
        answer:
          'Cocok. Paket unlimited bisa dipakai untuk kasir online, CCTV, dan WiFi pelanggan. Untuk usaha dengan banyak pengunjung, paket 100 Mbps lebih nyaman agar koneksi tetap lancar saat ramai.',
      },
      {
        question: 'Bagaimana cara cek jaringan di Beji?',
        answer:
          'Kirim alamat lengkap atau share location via WhatsApp. Kami cek kualitas sinyal di sekitar alamat, lalu infokan paket dan jadwal pemasangan sebelum ada pembayaran.',
      },
    ],
    nearbySlugs: ['pancoran-mas', 'limo', 'cinere'],
  },
  {
    slug: 'pancoran-mas',
    name: 'Pancoran Mas',
    kodePos: '16431–16436',
    kelurahan: [
      { name: 'Depok', kodePos: '16431' },
      { name: 'Depok Jaya', kodePos: '16432' },
      { name: 'Mampang', kodePos: '16433' },
      { name: 'Pancoran Mas', kodePos: '16436' },
      { name: 'Rangkapan Jaya', kodePos: '16435' },
      { name: 'Rangkapan Jaya Baru', kodePos: '16434' },
    ],
    character: 'Pusat kota & kawasan ruko',
    tagline: 'Pusat kota Depok, ruko & hunian keluarga',
    summary:
      'Pancoran Mas adalah pusat Kota Depok yang memadukan kawasan Depok Lama, ruko, perkantoran kecil, dan perumahan keluarga di sepanjang koridor Margonda dan Depok Lama.',
    localNote:
      'Dari Depok Lama dan Alun-alun Depok sampai Rangkapan Jaya dan Mampang, banyak bangunan lama dan ruko yang sulit ditarik kabel baru. XL SATU FWA memberi internet unlimited tanpa kabel untuk rumah, kontrakan, kos, dan usaha dengan proses daftar langsung lewat WhatsApp.',
    popularUseCase: 'Ruko UMKM, kos & rumah keluarga',
    useCases: [
      {
        title: 'Ruko & UMKM di Depok Lama',
        description:
          'Cocok untuk kasir digital, QRIS, CCTV, dan WiFi pelanggan tanpa menutup toko untuk proses penarikan kabel.',
      },
      {
        title: 'Rumah keluarga di Rangkapan Jaya',
        description:
          'Anak sekolah online dan orang tua yang WFH bisa jalan bersamaan dengan kuota unlimited.',
      },
      {
        title: 'Kos & kontrakan sekitar Stasiun Depok',
        description:
          'Praktis untuk pemilik kos yang ingin menambah koneksi tanpa mengubah instalasi listrik atau dinding.',
      },
    ],
    localAreas: [
      { name: 'Depok Lama', note: 'Pusat kota lama & ruko' },
      { name: 'Alun-alun Depok', note: 'Pusat aktivitas warga' },
      { name: 'Stasiun Depok', note: 'Akses KRL & kos' },
      { name: 'Rangkapan Jaya', note: 'Perumahan & usaha' },
      { name: 'Mampang', note: 'Rumah tinggal & kontrakan' },
      { name: 'Depok Jaya', note: 'Ruko & hunian padat' },
    ],
    signalNote:
      'Karena banyak bangunan rapat dan ruko bertingkat, posisi modem di Pancoran Mas sebaiknya dicek berdasarkan lantai dan arah jendela. Kirim share location agar kami bisa lihat titik terbaik sebelum teknisi datang.',
    metaTitle: 'Pasang WiFi XL SATU FWA Pancoran Mas Depok | Cek Sinyal',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Pancoran Mas, Depok tanpa tarik kabel. Cek sinyal di Depok Lama, Mampang, Rangkapan Jaya & sekitarnya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Depok Lama dan Rangkapan Jaya?',
        answer:
          'Kami melayani pengecekan sinyal di seluruh kelurahan Pancoran Mas, termasuk Depok Lama, Rangkapan Jaya, Rangkapan Jaya Baru, Mampang, Depok Jaya, dan Pancoran Mas. Ketersediaan aktivasi mengikuti hasil cek sinyal di alamat kamu.',
      },
      {
        question: 'Bisa pasang WiFi untuk ruko di Pancoran Mas?',
        answer:
          'Bisa. Untuk ruko, kami sarankan paket 100 Mbps bila dipakai banyak perangkat atau pelanggan. Posisi modem bisa diatur di lantai atas atau dekat jendela agar sinyal lebih stabil.',
      },
      {
        question: 'Apa bedanya dengan pasang WiFi kabel fiber?',
        answer:
          'XL SATU FWA tidak perlu tarik kabel dari tiang atau bor dinding. Cukup colok modem ke listrik, jadi lebih cepat untuk bangunan lama atau ruko yang tidak ingin renovasi.',
      },
      {
        question: 'Berapa lama proses pemasangan di Pancoran Mas?',
        answer:
          'Setelah pembayaran awal terverifikasi dan perangkat siap, teknisi akan menghubungi untuk menjadwalkan pemasangan. Lamanya bergantung pada antrean dan hasil cek sinyal di lokasi.',
      },
    ],
    nearbySlugs: ['beji', 'sukmajaya', 'cipayung', 'limo'],
  },
  {
    slug: 'sukmajaya',
    name: 'Sukmajaya',
    kodePos: '16411–16418',
    kelurahan: [
      { name: 'Mekarjaya', kodePos: '16411' },
      { name: 'Sukmajaya', kodePos: '16412' },
      { name: 'Tirtajaya', kodePos: '16412' },
      { name: 'Cisalak', kodePos: '16416' },
      { name: 'Abadijaya', kodePos: '16417' },
      { name: 'Baktijaya', kodePos: '16418' },
    ],
    character: 'Perumahan keluarga & Depok Timur',
    tagline: 'Perumahan keluarga & hunian dekat kampus UIII',
    summary:
      'Sukmajaya didominasi perumahan keluarga, kos, dan hunian padat di kawasan Depok Timur, dengan akses ke Jalan Raya Bogor dan sekitar kampus UIII di Cisalak.',
    localNote:
      'Dari Mekarjaya dan Abadijaya sampai Cisalak, Baktijaya, dan Tirtajaya, banyak rumah dan kos yang butuh koneksi stabil untuk kerja dari rumah dan kuliah online. Karena tidak bergantung pada kabel fiber, pemasangan bisa lebih cepat terutama di perumahan yang portnya penuh.',
    popularUseCase: 'Perumahan keluarga, kos & WFH',
    useCases: [
      {
        title: 'Kos & hunian sekitar Cisalak dan UIII',
        description:
          'Mahasiswa pascasarjana dan dosen yang tinggal sekitar Cisalak butuh koneksi stabil untuk riset, kelas online, dan meeting.',
      },
      {
        title: 'Rumah keluarga di Mekarjaya dan Abadijaya',
        description:
          'Paket 50–100 Mbps unlimited cukup untuk belajar online, streaming, dan kerja dari rumah.',
      },
      {
        title: 'Usaha rumahan di Baktijaya dan Tirtajaya',
        description:
          'Untuk toko online, reseller, dan usaha katering yang butuh upload cepat dan koneksi tidak putus.',
      },
    ],
    localAreas: [
      { name: 'Mekarjaya', note: 'Pusat kecamatan & perumahan' },
      { name: 'Abadijaya', note: 'Rumah keluarga & kos' },
      { name: 'Cisalak', note: 'Dekat kampus UIII & Jl. Raya Bogor' },
      { name: 'Baktijaya', note: 'Perumahan & kontrakan' },
      { name: 'Tirtajaya', note: 'Hunian & usaha rumahan' },
      { name: 'Sukmajaya', note: 'Hunian padat & fasilitas umum' },
    ],
    signalNote:
      'Di Sukmajaya, beda blok perumahan bisa punya kualitas sinyal yang berbeda. Kirim alamat lengkap atau share location, terutama jika rumah berada di gang dalam atau tertutup bangunan tinggi.',
    metaTitle: 'Pasang WiFi XL SATU FWA Sukmajaya Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Sukmajaya, Depok tanpa tarik kabel. Cek sinyal gratis di Mekarjaya, Abadijaya, Cisalak & Baktijaya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah ada layanan pasang WiFi XL SATU FWA di Sukmajaya?',
        answer:
          'Ada. Kami bantu cek sinyal gratis untuk seluruh kelurahan di Kecamatan Sukmajaya: Mekarjaya, Abadijaya, Baktijaya, Cisalak, Sukmajaya, dan Tirtajaya. Hasil cek menentukan apakah alamat bisa dipasang.',
      },
      {
        question: 'Cocok untuk kos mahasiswa di sekitar Cisalak dan UIII?',
        answer:
          'Cocok selama sinyal di lokasi kuat. Karena tanpa tarik kabel, pemilik kos tidak perlu izin renovasi dan penghuni bisa langsung menikmati WiFi unlimited.',
      },
      {
        question: 'Paket mana yang pas untuk rumah dengan banyak perangkat?',
        answer:
          'Untuk 4–8 perangkat aktif, paket 100 Mbps lebih nyaman, terutama jika ada WFH, streaming, dan game online bersamaan. Paket 50 Mbps cukup untuk kebutuhan harian 2–4 perangkat.',
      },
      {
        question: 'Apakah bisa dipasang di rumah yang sudah punya WiFi kabel?',
        answer:
          'Bisa. XL SATU FWA dapat menjadi koneksi utama atau cadangan saat internet kabel gangguan. Tidak perlu membongkar instalasi lama; modem FWA cukup ditempatkan di titik dengan sinyal terbaik.',
      },
    ],
    nearbySlugs: ['pancoran-mas', 'cimanggis', 'cilodong'],
  },
  {
    slug: 'cimanggis',
    name: 'Cimanggis',
    kodePos: '16451–16454',
    kelurahan: [
      { name: 'Cisalak Pasar', kodePos: '16452' },
      { name: 'Curug', kodePos: '16453' },
      { name: 'Harjamukti', kodePos: '16454' },
      { name: 'Mekarsari', kodePos: '16452' },
      { name: 'Pasir Gunung Selatan', kodePos: '16451' },
      { name: 'Tugu', kodePos: '16451' },
    ],
    character: 'Cluster & akses LRT Harjamukti',
    tagline: 'Cluster, perumahan & hunian dekat LRT Harjamukti',
    summary:
      'Cimanggis mencakup Harjamukti, Tugu, Mekarsari, Curug, Pasir Gunung Selatan, dan Cisalak Pasar—kawasan perumahan, cluster, dan kos dengan akses ke Stasiun LRT Harjamukti serta koridor Jalan Raya Bogor.',
    localNote:
      'Banyak cluster dan perumahan di Cimanggis yang sudah ramai penghuni, tetapi port fiber di blok tertentu masih penuh atau belum tersedia. XL SATU FWA hadir sebagai solusi internet rumah tanpa tarik kabel, cocok untuk keluarga, pekerja WFH, dan pemilik kos di sekitar Harjamukti dan Tugu.',
    popularUseCase: 'Cluster, kos & rumah keluarga',
    useCases: [
      {
        title: 'Cluster & perumahan di Harjamukti dan Mekarsari',
        description:
          'Solusi cepat saat slot fiber penuh atau proses instalasi kabel memakan waktu lama.',
      },
      {
        title: 'Kos & kontrakan sekitar LRT Harjamukti',
        description:
          'Penghuni komuter Jakarta bisa kerja dan kuliah online dengan koneksi unlimited.',
      },
      {
        title: 'Rumah keluarga di Tugu dan Curug',
        description:
          'Cocok untuk streaming, belajar anak, dan WFH dengan harga yang sudah termasuk PPN.',
      },
    ],
    localAreas: [
      { name: 'Harjamukti', note: 'Dekat Stasiun LRT Harjamukti' },
      { name: 'Tugu', note: 'Perumahan & kos' },
      { name: 'Mekarsari', note: 'Cluster & rumah keluarga' },
      { name: 'Curug', note: 'Hunian dekat Jl. Raya Bogor' },
      { name: 'Pasir Gunung Selatan', note: 'Kontrakan & rumah' },
      { name: 'Cisalak Pasar', note: 'Pusat pemerintahan kecamatan' },
    ],
    signalNote:
      'Di Cimanggis, kualitas sinyal di dalam cluster bisa berbeda tergantung posisi rumah terhadap jalan utama dan tinggi bangunan sekitar. Kirim share location agar kami bisa cek titik terbaik.',
    metaTitle: 'Pasang WiFi XL SATU FWA Cimanggis Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Cimanggis, Depok tanpa tarik kabel. Cek sinyal di Harjamukti, Tugu, Mekarsari & Curug gratis via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di cluster Harjamukti?',
        answer:
          'Kami bisa cek terlebih dahulu. Selama sinyal di unit rumah mencukupi, pemasangan FWA tidak perlu izin penarikan kabel dari pengelola cluster karena tidak ada kabel baru yang ditarik.',
      },
      {
        question: 'Kelurahan apa saja yang dilayani di Cimanggis?',
        answer:
          'Kami melayani pengecekan di Cisalak Pasar, Curug, Harjamukti, Mekarsari, Pasir Gunung Selatan, dan Tugu. Ketersediaan pemasangan mengikuti hasil cek sinyal di alamat.',
      },
      {
        question: 'Apakah bisa untuk kos di dekat Stasiun LRT Harjamukti?',
        answer:
          'Bisa. Untuk kos dengan banyak penghuni, kami sarankan paket 100 Mbps dan penempatan modem di area tengah atau lantai atas bila sinyal di lantai bawah kurang kuat.',
      },
      {
        question: 'Apa syarat daftar XL SATU FWA?',
        answer:
          'Cukup foto KTP, nomor HP aktif, email, dan alamat lengkap atau share location. Detail promo dan jadwal pemasangan akan diinformasikan via WhatsApp.',
      },
    ],
    nearbySlugs: ['sukmajaya', 'cilodong', 'tapos'],
  },
  {
    slug: 'tapos',
    name: 'Tapos',
    kodePos: '16461–16467',
    kelurahan: [
      { name: 'Sukatani', kodePos: '16461' },
      { name: 'Sukamaju Baru', kodePos: '16462' },
      { name: 'Leuwinanggung', kodePos: '16463' },
      { name: 'Tapos', kodePos: '16464' },
      { name: 'Cilangkap', kodePos: '16465' },
      { name: 'Jatijajar', kodePos: '16466' },
      { name: 'Cimpaeun', kodePos: '16467' },
    ],
    character: 'Kecamatan terluas & perumahan baru',
    tagline: 'Perumahan baru & hunian berkembang di selatan Depok',
    summary:
      'Tapos adalah kecamatan terluas di Kota Depok dengan pilihan perumahan baru, cluster, kontrakan, dan hunian yang berkembang dari Jatijajar hingga Leuwinanggung dan Sukatani.',
    localNote:
      'Banyak perumahan baru di Tapos yang belum tercover kabel fiber atau slot di bloknya masih penuh. XL SATU FWA cocok untuk keluarga muda, pekerja WFH, dan pemilik kontrakan yang ingin internet cepat aktif tanpa menunggu tarik kabel.',
    popularUseCase: 'Perumahan baru, cluster & kontrakan',
    useCases: [
      {
        title: 'Cluster & perumahan baru di Sukamaju Baru dan Cilangkap',
        description:
          'Pilihan cepat saat jaringan fiber belum masuk ke blok rumah atau masih menunggu antrean pemasangan.',
      },
      {
        title: 'Kontrakan & kos sekitar Jatijajar',
        description:
          'Dekat Terminal Jatijajar dan akses ke Cibinong maupun Jakarta, cocok untuk pekerja komuter.',
      },
      {
        title: 'Rumah keluarga di Leuwinanggung dan Sukatani',
        description:
          'Internet unlimited untuk anak sekolah, WFH, dan hiburan keluarga tanpa kuota terbatas.',
      },
    ],
    localAreas: [
      { name: 'Jatijajar', note: 'Dekat Terminal Jatijajar' },
      { name: 'Cilangkap', note: 'Perumahan & lahan baru' },
      { name: 'Cimpaeun', note: 'Hunian & usaha rumahan' },
      { name: 'Leuwinanggung', note: 'Perumahan baru & kontrakan' },
      { name: 'Sukamaju Baru', note: 'Cluster & rumah keluarga' },
      { name: 'Sukatani', note: 'Perumahan & akses Bogor' },
    ],
    signalNote:
      'Karena wilayah Tapos cukup luas dan kontur perumahannya beragam, pengecekan sinyal sebaiknya dilakukan di alamat lengkap, bukan hanya nama perumahan. Kirim share location agar estimasi lebih akurat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Tapos Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Tapos, Depok tanpa tarik kabel. Cek sinyal gratis di Jatijajar, Cilangkap, Sukatani & Leuwinanggung via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA menjangkau perumahan baru di Tapos?',
        answer:
          'Kami melayani pengecekan sinyal di seluruh kelurahan Tapos. Untuk perumahan baru, kirim nama cluster, blok, dan nomor rumah agar kami bisa cek kualitas sinyal di unit kamu.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Tapos?',
        answer:
          'Kecamatan Tapos terdiri dari Cilangkap, Cimpaeun, Jatijajar, Leuwinanggung, Sukamaju Baru, Sukatani, dan Tapos. Semua kelurahan bisa dicek sinyalnya lewat WhatsApp.',
      },
      {
        question: 'Mengapa WiFi FWA cocok untuk area yang belum ada fiber?',
        answer:
          'Karena koneksi dikirim lewat jaringan nirkabel, tidak perlu menunggu operator kabel membangun jaringan ke blok rumah. Selama sinyal XL kuat di lokasi, layanan bisa diaktifkan.',
      },
      {
        question: 'Apakah bisa dipasang di rumah yang baru ditempati?',
        answer:
          'Bisa. Sebaiknya rumah sudah memiliki listrik dan titik pemasangan yang jelas. Kirim share location serta rencana posisi modem agar kami bisa bantu cek sinyal sebelum teknisi datang.',
      },
    ],
    nearbySlugs: ['cilodong', 'cimanggis', 'cipayung'],
  },
  {
    slug: 'sawangan',
    name: 'Sawangan',
    kodePos: '16511–16519',
    kelurahan: [
      { name: 'Sawangan', kodePos: '16511' },
      { name: 'Sawangan Baru', kodePos: '16511' },
      { name: 'Kedaung', kodePos: '16516' },
      { name: 'Cinangka', kodePos: '16516' },
      { name: 'Pengasinan', kodePos: '16518' },
      { name: 'Pasir Putih', kodePos: '16519' },
      { name: 'Bedahan', kodePos: '16519' },
    ],
    character: 'Cluster baru & hunian keluarga',
    tagline: 'Cluster baru & rumah keluarga di Depok barat',
    summary:
      'Sawangan berkembang pesat dengan perumahan baru, cluster, dan hunian keluarga di Sawangan Baru, Pengasinan, Bedahan, hingga Kedaung dan Cinangka.',
    localNote:
      'Banyak perumahan di Sawangan yang baru terisi sebagian dan belum memiliki jaringan kabel fiber di semua blok. XL SATU FWA jadi solusi praktis untuk keluarga muda dan pekerja WFH yang butuh internet langsung aktif tanpa renovasi.',
    popularUseCase: 'Cluster baru, rumah keluarga & WFH',
    useCases: [
      {
        title: 'Cluster baru di Pengasinan dan Bedahan',
        description:
          'Cocok untuk rumah yang baru ditempati saat jaringan fiber belum tersedia di blok.',
      },
      {
        title: 'Rumah keluarga di Sawangan Baru',
        description:
          'Dekat pusat kecamatan dan sekolah, cocok untuk kebutuhan belajar dan hiburan anak.',
      },
      {
        title: 'Usaha rumahan & toko online di Kedaung',
        description:
          'Upload produk, iklan, dan komunikasi pelanggan lancar dengan koneksi unlimited.',
      },
    ],
    localAreas: [
      { name: 'Sawangan Baru', note: 'Perumahan & ruko' },
      { name: 'Pengasinan', note: 'Cluster & rumah keluarga' },
      { name: 'Bedahan', note: 'Hunian baru & kontrakan' },
      { name: 'Pasir Putih', note: 'Perumahan & usaha' },
      { name: 'Cinangka', note: 'Hunian & lahan berkembang' },
      { name: 'Kedaung', note: 'Rumah tinggal & kos' },
    ],
    signalNote:
      'Di Sawangan, area perumahan yang baru dibangun kadang dikelilingi lahan kosong atau bangunan baru sehingga sinyal bisa berubah. Kami sarankan cek sinyal setelah atap dan dinding rumah terpasang.',
    metaTitle: 'Pasang WiFi XL SATU FWA Sawangan Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Sawangan, Depok tanpa tarik kabel. Cek sinyal gratis di Pengasinan, Bedahan, Sawangan Baru & sekitarnya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di perumahan baru Sawangan?',
        answer:
          'Kami bantu cek sinyal di semua kelurahan Sawangan. Untuk perumahan baru, kirim nama cluster, blok, dan nomor rumah agar pengecekan lebih akurat.',
      },
      {
        question: 'Apakah harus tunggu fiber kalau belum ada di perumahan saya?',
        answer:
          'Tidak harus. XL SATU FWA memakai koneksi nirkabel sehingga bisa menjadi alternatif selama sinyal di rumah kamu kuat. Hasil cek sinyal akan kami infokan sebelum pendaftaran.',
      },
      {
        question: 'Kelurahan apa saja di Kecamatan Sawangan?',
        answer:
          'Kecamatan Sawangan terdiri dari Bedahan, Cinangka, Kedaung, Pasir Putih, Pengasinan, Sawangan, dan Sawangan Baru. Semua kelurahan bisa dicek sinyalnya lewat WhatsApp.',
      },
      {
        question: 'Paket apa yang cocok untuk keluarga di Sawangan?',
        answer:
          'Untuk 2–4 perangkat, 50 Mbps sudah cukup. Jika ada WFH, streaming, dan belajar online bersamaan, 100 Mbps lebih nyaman. Keduanya unlimited dan sudah termasuk PPN.',
      },
    ],
    nearbySlugs: ['bojongsari', 'cinere', 'limo', 'cipayung'],
  },
  {
    slug: 'bojongsari',
    name: 'Bojongsari',
    kodePos: '16521–16527',
    kelurahan: [
      { name: 'Bojongsari', kodePos: '16521' },
      { name: 'Bojongsari Baru', kodePos: '16522' },
      { name: 'Serua', kodePos: '16523' },
      { name: 'Pondok Petir', kodePos: '16524' },
      { name: 'Curug', kodePos: '16525' },
      { name: 'Duren Mekar', kodePos: '16526' },
      { name: 'Duren Seribu', kodePos: '16527' },
    ],
    character: 'Perumahan keluarga di barat daya',
    tagline: 'Hunian keluarga & perumahan di barat daya Depok',
    summary:
      'Bojongsari meliputi Pondok Petir, Serua, Duren Mekar, Duren Seribu, Bojongsari Baru, Curug, dan Bojongsari—kawasan perumahan dan hunian keluarga di sisi barat daya Kota Depok.',
    localNote:
      'Berbatasan dengan Tangerang Selatan dan Kabupaten Bogor, Bojongsari banyak dihuni pekerja komuter yang memilih rumah di perumahan atau kontrakan. XL SATU FWA cocok untuk hunian yang belum tercover fiber atau butuh koneksi tambahan tanpa kabel.',
    popularUseCase: 'Perumahan keluarga, kontrakan & UMKM',
    useCases: [
      {
        title: 'Perumahan & cluster di Serua dan Pondok Petir',
        description:
          'Alternatif cepat saat port fiber di blok belum tersedia atau masih penuh.',
      },
      {
        title: 'Kontrakan & kos di Bojongsari Baru',
        description:
          'Praktis untuk pekerja yang butuh WiFi unlimited untuk WFH dan hiburan.',
      },
      {
        title: 'UMKM & toko online',
        description:
          'Koneksi stabil untuk transaksi, chat pelanggan, dan upload konten tanpa kuota terbatas.',
      },
    ],
    localAreas: [
      { name: 'Pondok Petir', note: 'Perumahan & kos' },
      { name: 'Serua', note: 'Cluster & rumah keluarga' },
      { name: 'Duren Mekar', note: 'Hunian & kontrakan' },
      { name: 'Duren Seribu', note: 'Perumahan baru' },
      { name: 'Bojongsari Baru', note: 'Pusat kecamatan & ruko' },
      { name: 'Curug', note: 'Hunian & usaha rumahan' },
    ],
    signalNote:
      'Karena Bojongsari berada di perbatasan kota, kualitas sinyal bisa berbeda antarblok perumahan. Sertakan patokan seperti nama jalan atau RT/RW saat kirim alamat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Bojongsari Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Bojongsari, Depok tanpa tarik kabel. Cek sinyal di Pondok Petir, Serua, Duren Mekar & sekitarnya gratis via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA bisa dipasang di Bojongsari?',
        answer:
          'Kami melayani pengecekan di seluruh kelurahan Bojongsari. Kirim alamat lengkap via WhatsApp; jika sinyal mendukung, kami lanjutkan dengan info paket dan jadwal.',
      },
      {
        question: 'Apa saja kelurahan di Kecamatan Bojongsari?',
        answer:
          'Kecamatan Bojongsari terdiri dari Bojongsari, Bojongsari Baru, Curug, Duren Mekar, Duren Seribu, Pondok Petir, dan Serua.',
      },
      {
        question: 'Apakah cocok untuk rumah di perbatasan Tangsel–Bogor?',
        answer:
          'Cocok selama sinyal XL di titik rumah kuat. Kami akan cek berdasarkan share location karena kondisi tiap blok bisa berbeda.',
      },
      {
        question: 'Apakah bisa untuk usaha rumahan di Bojongsari?',
        answer:
          'Bisa. Paket unlimited 50 atau 100 Mbps dapat dipakai untuk toko online, kasir digital, CCTV, dan WiFi pelanggan. Kami bantu rekomendasikan paket sesuai jumlah perangkat.',
      },
    ],
    nearbySlugs: ['sawangan', 'cinere', 'limo'],
  },
  {
    slug: 'cilodong',
    name: 'Cilodong',
    kodePos: '16471–16475',
    kelurahan: [
      { name: 'Kalimulya', kodePos: '16471' },
      { name: 'Jatimulya', kodePos: '16472' },
      { name: 'Kalibaru', kodePos: '16473' },
      { name: 'Cilodong', kodePos: '16474' },
      { name: 'Sukamaju', kodePos: '16475' },
    ],
    character: 'Perumahan keluarga & kontrakan',
    tagline: 'Perumahan keluarga & kontrakan di Depok selatan',
    summary:
      'Cilodong terdiri dari Cilodong, Jatimulya, Kalibaru, Kalimulya, dan Sukamaju—wilayah hunian keluarga dengan perumahan, kontrakan, dan akses ke Cibinong serta pusat Kota Depok.',
    localNote:
      'Banyak perumahan di Cilodong yang sudah mapan, tetapi permintaan internet cepat terus meningkat untuk WFH, sekolah online, dan usaha rumahan. Karena tidak perlu tarik kabel, XL SATU FWA bisa menjadi alternatif cepat di rumah, kontrakan, maupun kos.',
    popularUseCase: 'Rumah keluarga, kontrakan & kos',
    useCases: [
      {
        title: 'Rumah keluarga di Jatimulya dan Kalimulya',
        description:
          'Koneksi unlimited untuk WFH, belajar online, dan streaming beberapa perangkat.',
      },
      {
        title: 'Kontrakan & kos di Kalibaru',
        description:
          'Cocok untuk pekerja komuter yang butuh WiFi siap pakai tanpa ribet instalasi.',
      },
      {
        title: 'Usaha rumahan di Sukamaju',
        description:
          'Untuk jualan online dan komunikasi pelanggan tanpa kuota terbatas.',
      },
    ],
    localAreas: [
      { name: 'Cilodong', note: 'Pusat kecamatan & ruko' },
      { name: 'Jatimulya', note: 'Perumahan & kos' },
      { name: 'Kalibaru', note: 'Rumah keluarga & kontrakan' },
      { name: 'Kalimulya', note: 'Cluster & hunian baru' },
      { name: 'Sukamaju', note: 'Perumahan & usaha rumahan' },
    ],
    signalNote:
      'Di Cilodong, rumah yang berada di gang dalam atau diapit bangunan tinggi sebaiknya dicek sinyalnya langsung. Kirim share location agar kami bisa menilai kebutuhan penempatan modem.',
    metaTitle: 'Pasang WiFi XL SATU FWA Cilodong Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Cilodong, Depok tanpa tarik kabel. Cek sinyal gratis di Jatimulya, Kalibaru, Kalimulya & Sukamaju via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Cilodong?',
        answer:
          'Kami melayani cek sinyal di Cilodong, Jatimulya, Kalibaru, Kalimulya, dan Sukamaju. Ketersediaan pemasangan tergantung hasil pengecekan di alamat kamu.',
      },
      {
        question: 'Bisa pasang WiFi tanpa tarik kabel untuk kontrakan?',
        answer:
          'Bisa. Tidak ada kabel baru yang ditarik atau dinding yang dibor, sehingga cocok untuk kontrakan dan kos.',
      },
      {
        question: 'Apakah kecepatan 50 Mbps cukup untuk keluarga?',
        answer:
          'Untuk 2–4 perangkat dengan pemakaian normal, 50 Mbps biasanya cukup. Jika banyak perangkat aktif bersamaan, pilih 100 Mbps.',
      },
      {
        question: 'Bagaimana cara mendaftar di Cilodong?',
        answer:
          'Kirim alamat atau share location via WhatsApp. Setelah cek sinyal, kami infokan paket, promo, dan langkah pendaftaran.',
      },
    ],
    nearbySlugs: ['sukmajaya', 'cimanggis', 'cipayung', 'tapos'],
  },
  {
    slug: 'cipayung',
    name: 'Cipayung',
    kodePos: '16441–16445',
    kelurahan: [
      { name: 'Cipayung Jaya', kodePos: '16441' },
      { name: 'Cipayung', kodePos: '16442' },
      { name: 'Pondok Jaya', kodePos: '16443' },
      { name: 'Bojong Pondok Terong', kodePos: '16444' },
      { name: 'Ratu Jaya', kodePos: '16445' },
    ],
    character: 'Hunian berkembang dekat Bogor',
    tagline: 'Perumahan, kontrakan & UMKM di selatan Depok',
    summary:
      'Cipayung mencakup Cipayung Jaya, Pondok Jaya, Ratu Jaya, Bojong Pondok Terong, dan Cipayung—kawasan perumahan dan hunian berkembang yang berbatasan dengan Kabupaten Bogor.',
    localNote:
      'Banyak keluarga di Cipayung memilih tinggal di perumahan atau kontrakan dengan akses ke pusat Kota Depok dan Bojonggede. XL SATU FWA membantu rumah dan usaha rumahan mendapatkan internet unlimited tanpa menunggu tarik kabel.',
    popularUseCase: 'Rumah keluarga, kontrakan & UMKM',
    useCases: [
      {
        title: 'Perumahan di Cipayung Jaya dan Pondok Jaya',
        description:
          'Untuk keluarga yang butuh internet stabil tanpa menunggu jaringan kabel.',
      },
      {
        title: 'Kontrakan & kos di Ratu Jaya',
        description:
          'WiFi unlimited siap pakai untuk pekerja dan mahasiswa.',
      },
      {
        title: 'UMKM di Bojong Pondok Terong',
        description:
          'Mendukung toko online, kasir digital, dan CCTV dengan koneksi yang konsisten.',
      },
    ],
    localAreas: [
      { name: 'Cipayung Jaya', note: 'Perumahan & ruko' },
      { name: 'Pondok Jaya', note: 'Cluster & rumah keluarga' },
      { name: 'Ratu Jaya', note: 'Hunian & kontrakan' },
      { name: 'Bojong Pondok Terong', note: 'Perumahan & lahan berkembang' },
      { name: 'Cipayung', note: 'Pusat kecamatan & hunian' },
    ],
    signalNote:
      'Karena Cipayung berbatasan langsung dengan Kabupaten Bogor, pengecekan sinyal sebaiknya berdasarkan titik rumah, bukan hanya nama kelurahan. Kirim share location untuk hasil lebih akurat.',
    metaTitle: 'Pasang WiFi XL SATU FWA Cipayung Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Cipayung, Depok tanpa tarik kabel. Cek sinyal gratis di Cipayung Jaya, Pondok Jaya, Ratu Jaya & sekitarnya via WA.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA melayani Kecamatan Cipayung?',
        answer:
          'Ya, kami melayani pengecekan sinyal di lima kelurahan Cipayung. Kirim alamat lengkap via WhatsApp untuk memastikan kualitas sinyal di rumah kamu.',
      },
      {
        question: 'Apa saja kelurahan di Kecamatan Cipayung?',
        answer:
          'Kecamatan Cipayung terdiri dari Bojong Pondok Terong, Cipayung, Cipayung Jaya, Pondok Jaya, dan Ratu Jaya.',
      },
      {
        question: 'Apakah bisa untuk usaha rumahan?',
        answer:
          'Bisa. Paket unlimited 50 atau 100 Mbps cukup untuk transaksi online, chat pelanggan, upload produk, dan CCTV.',
      },
      {
        question: 'Apakah bisa dipasang di rumah yang belum punya jaringan kabel?',
        answer:
          'Bisa, justru FWA dirancang sebagai alternatif tanpa kabel. Selama sinyal XL kuat di lokasi, pemasangan bisa dilakukan tanpa menunggu jaringan fiber masuk.',
      },
    ],
    nearbySlugs: ['pancoran-mas', 'cilodong', 'tapos', 'sawangan'],
  },
  {
    slug: 'cinere',
    name: 'Cinere',
    kodePos: '16541–16544',
    kelurahan: [
      { name: 'Cinere', kodePos: '16541' },
      { name: 'Pangkalan Jati Baru', kodePos: '16542' },
      { name: 'Pangkalan Jati', kodePos: '16543' },
      { name: 'Gandul', kodePos: '16544' },
    ],
    character: 'Townhouse & hunian premium',
    tagline: 'Townhouse, rumah & WFH di perbatasan Jaksel',
    summary:
      'Cinere meliputi Cinere, Gandul, Pangkalan Jati, dan Pangkalan Jati Baru—kawasan hunian mapan di barat laut Depok yang berbatasan dengan Jakarta Selatan.',
    localNote:
      'Banyak townhouse, rumah, dan kos di Cinere yang ditempati pekerja WFH dan keluarga yang mobilitas ke Jaksel. XL SATU FWA tanpa kabel dan tanpa bor tembok, cocok untuk hunian yang ingin internet cepat dengan instalasi rapi.',
    popularUseCase: 'Townhouse, rumah keluarga & WFH',
    useCases: [
      {
        title: 'Townhouse & rumah di Cinere Raya dan Andara',
        description:
          'Internet unlimited untuk WFH, meeting video, dan streaming tanpa mengubah interior.',
      },
      {
        title: 'Kos & kontrakan di Gandul',
        description:
          'Praktis untuk penghuni yang butuh WiFi siap pakai tanpa instalasi kabel.',
      },
      {
        title: 'Rumah keluarga di Pangkalan Jati',
        description:
          'Stabil untuk belajar online, kerja, dan hiburan keluarga.',
      },
    ],
    localAreas: [
      { name: 'Cinere Raya', note: 'Townhouse & hunian premium' },
      { name: 'Gandul', note: 'Perumahan & kos' },
      { name: 'Pangkalan Jati', note: 'Rumah keluarga & WFH' },
      { name: 'Pangkalan Jati Baru', note: 'Cluster & hunian baru' },
      { name: 'Andara', note: 'Hunian premium dekat Jaksel' },
    ],
    signalNote:
      'Di Cinere, bangunan bertingkat dan pepohonan rimbun bisa memengaruhi sinyal. Kami sarankan pengecekan di titik yang direncanakan untuk modem, misalnya dekat jendela lantai atas.',
    metaTitle: 'Pasang WiFi XL SATU FWA Cinere Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Cinere, Depok tanpa tarik kabel. Cek sinyal gratis di Gandul, Pangkalan Jati, Cinere Raya & sekitarnya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Cinere?',
        answer:
          'Kami melayani cek sinyal di Cinere, Gandul, Pangkalan Jati, dan Pangkalan Jati Baru. Hasil pengecekan di alamat akan menentukan apakah pemasangan bisa dilakukan.',
      },
      {
        question: 'Cocok untuk townhouse atau rumah tanpa bor tembok?',
        answer:
          'Cocok. Pemasangan FWA tidak memerlukan penarikan kabel atau bor dinding; modem cukup ditempatkan di titik dengan sinyal terbaik.',
      },
      {
        question: 'Kelurahan apa saja yang termasuk Kecamatan Cinere?',
        answer:
          'Kecamatan Cinere terdiri dari Cinere, Gandul, Pangkalan Jati, dan Pangkalan Jati Baru.',
      },
      {
        question: 'Apakah bisa untuk rumah yang dipakai WFH dan banyak meeting?',
        answer:
          'Bisa. Untuk meeting video intensif dan banyak perangkat, paket 100 Mbps lebih disarankan. Paket 50 Mbps tetap bisa untuk pemakaian harian 2–4 perangkat.',
      },
    ],
    nearbySlugs: ['limo', 'beji', 'bojongsari', 'sawangan'],
  },
  {
    slug: 'limo',
    name: 'Limo',
    kodePos: '16531–16534',
    kelurahan: [
      { name: 'Limo', kodePos: '16531' },
      { name: 'Meruyung', kodePos: '16532' },
      { name: 'Grogol', kodePos: '16533' },
      { name: 'Krukut', kodePos: '16534' },
    ],
    character: 'Hunian keluarga & kos',
    tagline: 'Hunian keluarga & kos di barat daya Depok',
    summary:
      'Limo terdiri dari Limo, Krukut, Grogol, dan Meruyung—kawasan hunian keluarga dan kos di barat daya Depok, dekat dengan Cinere, Sawangan, dan pusat Kota Depok.',
    localNote:
      'Dari Limo dan Krukut sampai Grogol dan Meruyung, banyak perumahan, kontrakan, dan kos yang tumbuh di sekitar koridor Limo Raya. XL SATU FWA cocok untuk keluarga dan pekerja yang ingin internet unlimited tanpa tarik kabel.',
    popularUseCase: 'Rumah keluarga, kos & kontrakan',
    useCases: [
      {
        title: 'Perumahan & cluster di Limo dan Meruyung',
        description:
          'Untuk keluarga yang butuh koneksi stabil tanpa menunggu fiber.',
      },
      {
        title: 'Kos & kontrakan di Krukut',
        description:
          'WiFi siap pakai untuk pekerja dan mahasiswa.',
      },
      {
        title: 'Usaha rumahan di Grogol',
        description:
          'Mendukung toko online, kasir, dan CCTV dengan internet unlimited.',
      },
    ],
    localAreas: [
      { name: 'Limo', note: 'Pusat kecamatan & ruko' },
      { name: 'Krukut', note: 'Hunian & lahan berkembang' },
      { name: 'Grogol', note: 'Perumahan & kontrakan' },
      { name: 'Meruyung', note: 'Cluster & rumah keluarga' },
    ],
    signalNote:
      'Di Limo, kualitas sinyal bisa berbeda antara rumah di jalan utama dan hunian di gang dalam. Kirim share location atau patokan jalan agar kami bisa cek kebutuhan pemasangan.',
    metaTitle: 'Pasang WiFi XL SATU FWA Limo Depok | Cek Sinyal via WA',
    metaDescription:
      'Pasang WiFi XL SATU FWA di Limo, Depok tanpa tarik kabel. Cek sinyal gratis di Krukut, Grogol, Meruyung & sekitarnya via WhatsApp.',
    faqs: [
      {
        question: 'Apakah XL SATU FWA tersedia di Kecamatan Limo?',
        answer:
          'Kami melayani cek sinyal di Limo, Krukut, Grogol, dan Meruyung. Kirim alamat lengkap atau share location via WhatsApp untuk pengecekan gratis.',
      },
      {
        question: 'Apa saja kelurahan di Kecamatan Limo?',
        answer:
          'Kecamatan Limo terdiri dari Grogol, Krukut, Limo, dan Meruyung.',
      },
      {
        question: 'Apakah bisa dipasang di kos atau kontrakan?',
        answer:
          'Bisa, selama sinyal di titik pemasangan kuat. Tidak perlu izin bor atau tarik kabel, sehingga lebih praktis untuk kos dan kontrakan.',
      },
      {
        question: 'Apakah bisa jadi koneksi cadangan saat WiFi kabel gangguan?',
        answer:
          'Bisa. Banyak pelanggan memakai XL SATU FWA sebagai koneksi utama atau cadangan. Cukup siapkan colokan listrik di dekat jendela atau area dengan sinyal terbaik.',
      },
    ],
    nearbySlugs: ['cinere', 'beji', 'pancoran-mas', 'sawangan'],
  },
];

export const depokKecamatanBySlug = new Map(depokKecamatan.map((item) => [item.slug, item]));

export function getDepokKecamatan(slug: string): DepokKecamatan | undefined {
  return depokKecamatanBySlug.get(slug);
}

export function getDepokKecamatanPath(slug: string): string {
  return `/area/depok/${slug}/`;
}

export function getNearbyDepokKecamatan(item: DepokKecamatan): DepokKecamatan[] {
  return item.nearbySlugs
    .map((slug) => depokKecamatanBySlug.get(slug))
    .filter((nearby): nearby is DepokKecamatan => Boolean(nearby));
}

export const depokKelurahanCount = depokKecamatan.reduce((total, item) => total + item.kelurahan.length, 0);
