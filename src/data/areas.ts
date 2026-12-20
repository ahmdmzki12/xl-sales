export interface AreaInfo {
  slug: string;
  name: string;
  shortName: string;
  group: 'Jakarta' | 'Bodetabek' | 'Kawasan';
  summary: string;
  localNote: string;
  kecamatanList: string[];
  popularUseCase: string;
  metaTitle: string;
  metaDescription: string;
}

export const areas: AreaInfo[] = [
  {
    slug: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    shortName: 'Jaksel',
    group: 'Jakarta',
    summary: 'Layanan pasang WiFi XL Wireless untuk rumah, apartemen, kos, dan kantor kecil di Jakarta Selatan.',
    localNote:
      'Banyak penghuni kos eksklusif dan apartemen di Jaksel memilih WiFi Wireless karena tidak perlu izin tarik kabel baru dari pengelola gedung.',
    kecamatanList: [
      'Kebayoran Baru',
      'Kebayoran Lama',
      'Cilandak',
      'Pasar Minggu',
      'Jagakarsa',
      'Tebet',
      'Setiabudi',
      'Mampang Prapatan',
      'Pancoran',
      'Pesanggrahan',
    ],
    popularUseCase: 'Kos, apartemen, WFH & rumah tinggal',
    metaTitle: 'Pasang XL SATU FWA Jakarta Selatan | Cek Sinyal via WA',
    metaDescription:
      'Cari XL SATU FWA di Jakarta Selatan? Cek ketersediaan sinyal di Tebet, Cilandak, Kebayoran, Pasar Minggu, Jagakarsa & sekitarnya langsung via WhatsApp.',
  },
  {
    slug: 'jakarta-barat',
    name: 'Jakarta Barat',
    shortName: 'Jakbar',
    group: 'Jakarta',
    summary: 'Pemasangan praktis WiFi XL tanpa kabel fiber untuk area perumahan, ruko, dan kos di Jakarta Barat.',
    localNote:
      'Cocok untuk ruko usaha, rumah cluster, maupun area padat penduduk di Jakbar yang butuh internet cepat tanpa menunggu antrean tarik kabel.',
    kecamatanList: [
      'Cengkareng',
      'Grogol Petamburan',
      'Kebon Jeruk',
      'Kembangan',
      'Palmerah',
      'Kalideres',
      'Taman Sari',
      'Tambora',
    ],
    popularUseCase: 'Ruko, rumah cluster & kos mahasiswa',
    metaTitle: 'Pasang WiFi XL Wireless Jakarta Barat | Cek Jaringan via WA',
    metaDescription:
      'Layanan pasang XL SATU FWA area Jakarta Barat: Cengkareng, Kebon Jeruk, Kembangan, Palmerah, Kalideres & sekitarnya. Tanya promo lewat WhatsApp.',
  },
  {
    slug: 'jakarta-timur',
    name: 'Jakarta Timur',
    shortName: 'Jaktim',
    group: 'Jakarta',
    summary: 'Solusi internet rumah stabil di Jakarta Timur dengan proses daftar langsung lewat WhatsApp.',
    localNote:
      'Sangat membantu untuk perumahan keluarga dan rumah dua lantai di Jaktim — cukup kirim lokasi untuk cek kekuatan sinyal di titik rumah kamu.',
    kecamatanList: [
      'Duren Sawit',
      'Cakung',
      'Jatinegara',
      'Pasar Rebo',
      'Kramat Jati',
      'Makasar',
      'Ciracas',
      'Cipayung',
      'Matraman',
      'Pulo Gadung',
    ],
    popularUseCase: 'Rumah keluarga & usaha rumahan',
    metaTitle: 'Pasang XL SATU FWA Jakarta Timur | Cek Jaringan & Promo',
    metaDescription:
      'Daftar WiFi XL Wireless di Jakarta Timur tanpa ribet. Melayani Duren Sawit, Cakung, Jatinegara, Pasar Rebo, Ciracas, Cipayung & sekitarnya.',
  },
  {
    slug: 'jakarta-pusat',
    name: 'Jakarta Pusat',
    shortName: 'Jakpus',
    group: 'Jakarta',
    summary: 'Pasang WiFi XL Wireless cepat untuk apartemen, kantor kecil, dan hunian di Jakarta Pusat.',
    localNote:
      'Di area Jakpus yang banyak gedung dan akses terbatas, router wireless jadi opsi paling fleksibel karena cukup colok listrik langsung jalan.',
    kecamatanList: [
      'Menteng',
      'Tanah Abang',
      'Kemayoran',
      'Cempaka Putih',
      'Senen',
      'Gambir',
      'Johar Baru',
      'Sawah Besar',
    ],
    popularUseCase: 'Apartemen, studio & kantor kecil',
    metaTitle: 'Pasang WiFi XL Wireless Jakarta Pusat | Cek Jaringan Gratis',
    metaDescription:
      'Butuh WiFi tanpa kabel di Jakarta Pusat? Cek jaringan & aktivasi XL SATU FWA untuk Menteng, Kemayoran, Tanah Abang, dan Cempaka Putih.',
  },
  {
    slug: 'jakarta-utara',
    name: 'Jakarta Utara',
    shortName: 'Jakut',
    group: 'Jakarta',
    summary: 'Internet wireless praktis untuk hunian, apartemen, dan ruko bisnis di wilayah Jakarta Utara.',
    localNote:
      'Kami bantu cek kualitas sinyal di tiap blok perumahan maupun lantai apartemen sebelum kamu putuskan ambil paket.',
    kecamatanList: [
      'Kelapa Gading',
      'Tanjung Priok',
      'Penjaringan',
      'Pademangan',
      'Koja',
      'Cilincing',
    ],
    popularUseCase: 'Apartemen, ruko & rumah tinggal',
    metaTitle: 'Pasang WiFi XL Wireless Jakarta Utara | Info Paket & Promo',
    metaDescription:
      'Pemasangan XL SATU FWA wilayah Jakarta Utara: Kelapa Gading, Tanjung Priok, Penjaringan, Koja, Cilincing. Cek jaringan langsung via WhatsApp.',
  },
  {
    slug: 'bogor',
    name: 'Kota & Kab. Bogor',
    shortName: 'Bogor',
    group: 'Bodetabek',
    summary: 'Solusi WiFi XL Wireless untuk rumah dan perumahan baru di Bogor yang belum tercover kabel fiber.',
    localNote:
      'Di banyak perumahan baru dan area Cibinong–Bojonggede–Cileungsi, WiFi Wireless jadi solusi cepat saat jaringan fiber masih penuh atau belum masuk.',
    kecamatanList: [
      'Bogor Tengah',
      'Bogor Utara',
      'Bogor Barat',
      'Bogor Timur',
      'Bogor Selatan',
      'Tanah Sareal',
      'Cibinong',
      'Bojonggede',
      'Gunung Putri',
      'Cileungsi',
    ],
    popularUseCase: 'Perumahan baru & area non-fiber',
    metaTitle: 'Pasang WiFi XL Wireless Bogor (Kota & Kab.) | Cek Area via WA',
    metaDescription:
      'Cek jaringan WiFi XL Wireless di Bogor Kota, Cibinong, Bojonggede, Gunung Putri & Cileungsi. Cocok untuk rumah baru tanpa tunggu tarik kabel.',
  },
  {
    slug: 'depok',
    name: 'Kota Depok',
    shortName: 'Depok',
    group: 'Bodetabek',
    summary: 'Pemasangan WiFi XL Wireless cepat untuk rumah, kos mahasiswa, dan UMKM di seluruh Depok.',
    localNote:
      'Area kampus Margonda/Beji hingga perumahan di Sawangan dan Cimanggis bisa langsung dicek sinyalnya gratis lewat chat WhatsApp.',
    kecamatanList: [
      'Beji / Margonda',
      'Pancoran Mas',
      'Sukmajaya',
      'Cimanggis',
      'Tapos',
      'Sawangan',
      'Bojongsari',
      'Cilodong',
      'Cipayung',
      'Cinere',
      'Limo',
    ],
    popularUseCase: 'Kos mahasiswa, rumah & UMKM',
    metaTitle: 'Pasang WiFi XL Wireless Depok | Cek Sinyal Margonda – Sawangan',
    metaDescription:
      'Mau pasang XL SATU FWA di Depok? Cek jaringan area Beji, Margonda, Pancoran Mas, Sukmajaya, Cimanggis, Sawangan & Cinere lewat WhatsApp.',
  },
  {
    slug: 'tangerang',
    name: 'Kota & Kab. Tangerang',
    shortName: 'Tangerang',
    group: 'Bodetabek',
    summary: 'Layanan pasang WiFi XL Wireless untuk rumah, kontrakan, dan ruko di Kota maupun Kabupaten Tangerang.',
    localNote:
      'Cocok buat kamu yang tinggal di perumahan berkembang di Cikupa, Karawaci, atau Ciledug dan ingin internet langsung aktif tanpa ribet.',
    kecamatanList: [
      'Cipondoh',
      'Ciledug',
      'Karawaci',
      'Tangerang',
      'Jatiuwung',
      'Batuceper',
      'Cikupa',
      'Kelapa Dua',
      'Curug',
      'Pasar Kemis',
    ],
    popularUseCase: 'Perumahan, kontrakan & toko online',
    metaTitle: 'Pasang XL SATU FWA Tangerang | Cek Area & Promo',
    metaDescription:
      'Daftar WiFi XL Wireless untuk area Cipondoh, Ciledug, Karawaci, Kelapa Dua, Cikupa & Pasar Kemis. Cek coverage gratis langsung lewat WhatsApp.',
  },
  {
    slug: 'tangerang-selatan',
    name: 'Tangerang Selatan',
    shortName: 'Tangsel',
    group: 'Bodetabek',
    summary: 'Pasang WiFi XL Wireless praktis untuk cluster, townhouse, dan kos di area Tangerang Selatan.',
    localNote:
      'Banyak warga Serpong, Bintaro, Ciputat, dan Pamulang memilih WiFi Wireless karena instalasi rapi tanpa perlu melubangi tembok.',
    kecamatanList: [
      'Serpong / BSD',
      'Serpong Utara',
      'Pondok Aren / Bintaro',
      'Ciputat',
      'Ciputat Timur',
      'Pamulang',
      'Setu',
    ],
    popularUseCase: 'Cluster, WFH & rumah modern',
    metaTitle: 'Pasang WiFi XL Wireless Tangsel (BSD, Bintaro, Ciputat, Pamulang)',
    metaDescription:
      'Cek jaringan XL SATU FWA di Tangerang Selatan: BSD Serpong, Bintaro, Ciputat, Pamulang & Setu. Konsultasi paket & promo via WhatsApp.',
  },
  {
    slug: 'bekasi',
    name: 'Kota & Kab. Bekasi',
    shortName: 'Bekasi',
    group: 'Bodetabek',
    summary: 'Pemasangan WiFi XL Wireless tanpa kabel untuk perumahan dan ruko di Kota Bekasi hingga Cikarang.',
    localNote:
      'Sangat membantu untuk perumahan di Bekasi Utara, Tambun, dan Cikarang yang port fiber-nya sering penuh atau belum tersedia.',
    kecamatanList: [
      'Bekasi Barat',
      'Bekasi Timur',
      'Bekasi Utara',
      'Bekasi Selatan',
      'Jatiasih',
      'Pondok Gede',
      'Rawalumbu',
      'Tambun Selatan',
      'Cibitung',
      'Cikarang',
    ],
    popularUseCase: 'Perumahan keluarga & kontrakan',
    metaTitle: 'Pasang XL SATU FWA Bekasi & Cikarang | Cek Sinyal via WA',
    metaDescription:
      'Layanan XL SATU FWA area Kota Bekasi, Jatiasih, Pondok Gede, Tambun, Cibitung & Cikarang. Cek jaringan gratis lewat WhatsApp.',
  },
  // Kawasan & Kecamatan Populer (Hyperlocal SEO)
  {
    slug: 'margonda-depok',
    name: 'Margonda & Beji (Depok)',
    shortName: 'Margonda',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA tanpa tarik kabel untuk kos mahasiswa, apartemen, dan kafe sekitar Margonda & Beji.',
    localNote:
      'Kawasan kampus UI/Margonda sangat banyak kos dan apartemen yang tidak mengizinkan bor tembok — koneksi wireless 5G jadi pilihan paling praktis.',
    kecamatanList: ['Beji', 'Margonda Raya', 'Pondok Cina', 'Kukusan', 'Kemiri Muka', 'Tanah Baru'],
    popularUseCase: 'Kos mahasiswa, apartemen & kafe',
    metaTitle: 'Pasang WiFi Tanpa Kabel Margonda & Beji Depok | XL SATU FWA',
    metaDescription:
      'Cari WiFi cepat tanpa bor tembok di Margonda, Beji, Kukusan & Pondok Cina Depok? Cek sinyal XL SATU FWA 5G gratis via WhatsApp.',
  },
  {
    slug: 'cilandak',
    name: 'Cilandak (Jaksel)',
    shortName: 'Cilandak',
    group: 'Kawasan',
    summary: 'Layanan pasang XL SATU FWA untuk rumah tinggal, kos eksklusif, dan kantor kecil di kawasan Cilandak.',
    localNote:
      'Cocok untuk hunian sekitar Fatmawati, Cipete, dan Lebak Bulus yang membutuhkan internet stabil untuk WFH tanpa menunggu jadwal tarik kabel.',
    kecamatanList: ['Cilandak Barat', 'Cipete Selatan', 'Gandaria Selatan', 'Lebak Bulus', 'Pondok Labu'],
    popularUseCase: 'Rumah tinggal, kos & WFH',
    metaTitle: 'Pasang XL SATU FWA Cilandak & Fatmawati Jaksel',
    metaDescription:
      'Cek jaringan XL SATU FWA tanpa tarik kabel di Cilandak Barat, Cipete, Lebak Bulus & Pondok Labu Jakarta Selatan. Gratis cek sinyal lewat WA.',
  },
  {
    slug: 'tebet',
    name: 'Tebet (Jaksel)',
    shortName: 'Tebet',
    group: 'Kawasan',
    summary: 'Solusi internet rumah & usaha kuliner di Tebet dengan instalasi rapi tanpa tarik kabel fiber.',
    localNote:
      'Ideal untuk rumah lama, kos karyawan, hingga ruko usaha di Tebet Timur, Tebet Barat, dan Manggarai.',
    kecamatanList: ['Tebet Barat', 'Tebet Timur', 'Menteng Dalam', 'Manggarai', 'Bukit Duri'],
    popularUseCase: 'Kos karyawan, rumah & ruko kuliner',
    metaTitle: 'Pasang XL SATU FWA Tebet Jakarta Selatan | Tanpa Tarik Kabel',
    metaDescription:
      'Mau pasang WiFi XL SATU FWA di Tebet Barat, Tebet Timur, Manggarai & Menteng Dalam? Cek sinyal 5G & promo terbaru lewat WhatsApp.',
  },
  {
    slug: 'bsd-serpong',
    name: 'BSD Serpong (Tangsel)',
    shortName: 'BSD Serpong',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA 5G untuk cluster perumahan, ruko, dan hunian baru sekitar BSD City & Serpong.',
    localNote:
      'Banyak penghuni cluster baru di BSD & Serpong memakai FWA sebagai solusi cepat saat slot fiber penuh atau butuh pemasangan instan.',
    kecamatanList: ['Serpong', 'Serpong Utara', 'Lengkong Gudang', 'Rawa Buntu', 'Pagedangan', 'Cisauk'],
    popularUseCase: 'Cluster modern, WFH & ruko',
    metaTitle: 'Pasang XL SATU FWA BSD City & Serpong Tangsel',
    metaDescription:
      'Solusi WiFi cepat tanpa kabel di BSD Serpong, Rawa Buntu, Pagedangan & Cisauk. Harga XL SATU FWA sudah termasuk PPN & gratis pasang.',
  },
  {
    slug: 'bintaro',
    name: 'Bintaro (Tangsel)',
    shortName: 'Bintaro',
    group: 'Kawasan',
    summary: 'Layanan pasang WiFi XL SATU FWA untuk rumah keluarga, townhouse, dan ruko area Bintaro Jaya.',
    localNote:
      'Instalasi bersih tanpa melubangi dinding — pas untuk rumah maupun ruko di sektor-sektor Bintaro dan Pondok Aren.',
    kecamatanList: ['Pondok Aren', 'Pondok Jaya', 'Pondok Pucung', 'Jurang Mangu', 'Parigi'],
    popularUseCase: 'Rumah keluarga, townhouse & ruko',
    metaTitle: 'Pasang XL SATU FWA Bintaro & Pondok Aren Tangsel',
    metaDescription:
      'Cek jaringan XL SATU FWA di Bintaro Jaya, Pondok Aren, Pondok Pucung & Jurang Mangu. Gratis cek sinyal & gratis biaya pemasangan.',
  },
  {
    slug: 'pamulang',
    name: 'Pamulang (Tangsel)',
    shortName: 'Pamulang',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited hingga 100 Mbps untuk perumahan, kos, dan UMKM di kawasan Pamulang.',
    localNote:
      'Banyak dipakai oleh keluarga dan pelaku usaha online sekitar Pamulang Barat, Pamulang Timur, hingga Pondok Cabe.',
    kecamatanList: ['Pamulang Barat', 'Pamulang Timur', 'Benda Baru', 'Pondok Benda', 'Pondok Cabe'],
    popularUseCase: 'Perumahan, kos & toko online',
    metaTitle: 'Pasang XL SATU FWA Pamulang & Pondok Cabe Tangsel',
    metaDescription:
      'Daftar XL SATU FWA di Pamulang Barat, Pamulang Timur, Benda Baru & Pondok Cabe. Paket 50 & 100 Mbps sudah termasuk PPN.',
  },
  {
    slug: 'cikarang',
    name: 'Cikarang (Kab. Bekasi)',
    shortName: 'Cikarang',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa kabel fiber untuk perumahan, kontrakan, dan kos karyawan di seluruh kawasan Cikarang.',
    localNote:
      'Cocok untuk warga perumahan dan area kos sekitar Jababeka, Lippo Cikarang, hingga Cikarang Barat yang slot fiber-nya sering penuh.',
    kecamatanList: ['Cikarang Utara', 'Cikarang Selatan', 'Cikarang Barat', 'Cikarang Timur', 'Jababeka', 'Lippo Cikarang'],
    popularUseCase: 'Kontrakan, kos karyawan & perumahan',
    metaTitle: 'Pasang XL SATU FWA Cikarang & Jababeka | Cek Sinyal Gratis',
    metaDescription:
      'Cari WiFi unlimited tanpa tarik kabel di Cikarang Utara, Selatan, Barat, Jababeka & Lippo Cikarang? Cek sinyal XL SATU FWA via WA.',
  },
  {
    slug: 'tambun-cibitung',
    name: 'Tambun & Cibitung',
    shortName: 'Tambun',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA untuk rumah keluarga dan perumahan baru di Tambun Selatan, Tambun Utara & Cibitung.',
    localNote:
      'Alternatif cepat saat jaringan fiber belum menjangkau blok perumahan atau sedang penuh antrean.',
    kecamatanList: ['Tambun Selatan', 'Tambun Utara', 'Cibitung', 'Jatimulya', 'Mangunjaya'],
    popularUseCase: 'Perumahan keluarga & cluster baru',
    metaTitle: 'Pasang XL SATU FWA Tambun & Cibitung Bekasi',
    metaDescription:
      'Pasang WiFi XL SATU FWA 5G di Tambun Selatan, Tambun Utara, Cibitung & Jatimulya. Harga include PPN dan gratis biaya pemasangan.',
  },
  {
    slug: 'cibinong-bojonggede',
    name: 'Cibinong & Bojonggede',
    shortName: 'Cibinong',
    group: 'Kawasan',
    summary: 'Layanan pasang WiFi XL SATU FWA tanpa tarik kabel di area Cibinong, Bojonggede, dan sekitarnya.',
    localNote:
      'Membantu penghuni perumahan baru di Kabupaten Bogor yang membutuhkan internet langsung aktif untuk rumah dan kerja.',
    kecamatanList: ['Cibinong', 'Bojonggede', 'Pabuaran', 'Sukaraja', 'Citayam'],
    popularUseCase: 'Perumahan baru & rumah tinggal',
    metaTitle: 'Pasang XL SATU FWA Cibinong, Bojonggede & Citayam Bogor',
    metaDescription:
      'Cek sinyal XL SATU FWA tanpa kabel fiber di Cibinong, Bojonggede, Sukaraja & Citayam. Paket 50 & 100 Mbps gratis pemasangan.',
  },
  {
    slug: 'kelapa-gading',
    name: 'Kelapa Gading (Jakut)',
    shortName: 'Kelapa Gading',
    group: 'Kawasan',
    summary: 'Solusi WiFi cepat untuk apartemen, rumah tinggal, dan ruko usaha di kawasan Kelapa Gading.',
    localNote:
      'Praktis untuk unit apartemen maupun ruko sewa di Kelapa Gading karena tidak memerlukan penarikan kabel baru atau bor dinding.',
    kecamatanList: ['Kelapa Gading Barat', 'Kelapa Gading Timur', 'Pegangsaan Dua', 'Sunter'],
    popularUseCase: 'Apartemen, ruko & rumah tinggal',
    metaTitle: 'Pasang XL SATU FWA Kelapa Gading & Sunter Jakarta Utara',
    metaDescription:
      'Pasang WiFi tanpa kabel di Kelapa Gading Barat, Timur, Pegangsaan Dua & Sunter. Cek jaringan XL SATU FWA gratis lewat WhatsApp.',
  },
  {
    slug: 'pasar-minggu',
    name: 'Pasar Minggu (Jaksel)',
    shortName: 'Pasar Minggu',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA untuk rumah tinggal, kos karyawan, dan ruko di Pasar Minggu.',
    localNote:
      'Praktis untuk area Pejaten, Ragunan, dan Tanjung Barat tanpa perlu ribet tarik kabel fiber.',
    kecamatanList: ['Pasar Minggu', 'Pejaten Barat', 'Pejaten Timur', 'Ragunan', 'Tanjung Barat', 'Kebagusan'],
    popularUseCase: 'Rumah tinggal, kos & kantor kecil',
    metaTitle: 'Pasang XL SATU FWA Pasar Minggu, Pejaten & Ragunan Jaksel',
    metaDescription:
      'Cek sinyal XL SATU FWA di Pasar Minggu, Pejaten, Ragunan, Tanjung Barat & Kebagusan. WiFi 5G tanpa tarik kabel, include PPN.',
  },
  {
    slug: 'jagakarsa',
    name: 'Jagakarsa (Jaksel)',
    shortName: 'Jagakarsa',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited 50 & 100 Mbps untuk perumahan dan kos di area Jagakarsa.',
    localNote:
      'Banyak dipakai di kawasan Lenteng Agung, Srengseng Sawah, dan Ciganjur untuk rumah keluarga dan mahasiswa.',
    kecamatanList: ['Jagakarsa', 'Lenteng Agung', 'Srengseng Sawah', 'Ciganjur', 'Cipedak', 'Tanjung Barat'],
    popularUseCase: 'Perumahan keluarga & kos mahasiswa',
    metaTitle: 'Pasang XL SATU FWA Jagakarsa & Lenteng Agung Jaksel',
    metaDescription:
      'Layanan pasang WiFi XL SATU FWA di Jagakarsa, Lenteng Agung, Srengseng Sawah & Ciganjur. Cek sinyal gratis lewat WhatsApp.',
  },
  {
    slug: 'kebon-jeruk',
    name: 'Kebon Jeruk (Jakbar)',
    shortName: 'Kebon Jeruk',
    group: 'Kawasan',
    summary: 'Solusi WiFi cepat tanpa kabel fiber untuk rumah, studio, dan ruko di Kebon Jeruk.',
    localNote:
      'Mendukung kebutuhan WFH, usaha online, dan hunian kos di sekitar Duri Kepa, Kedoya, dan Sukabumi Utara.',
    kecamatanList: ['Kebon Jeruk', 'Kedoya Selatan', 'Kedoya Utara', 'Duri Kepa', 'Sukabumi Utara', 'Kelapa Dua'],
    popularUseCase: 'Rumah tinggal, ruko & kos',
    metaTitle: 'Pasang XL SATU FWA Kebon Jeruk & Kedoya Jakarta Barat',
    metaDescription:
      'Pasang WiFi tanpa tarik kabel di Kebon Jeruk, Kedoya, Duri Kepa & Sukabumi Utara Jakarta Barat. Harga sudah termasuk PPN.',
  },
  {
    slug: 'cengkareng',
    name: 'Cengkareng (Jakbar)',
    shortName: 'Cengkareng',
    group: 'Kawasan',
    summary: 'Layanan XL SATU FWA unlimited untuk perumahan, apartemen, dan ruko di Cengkareng.',
    localNote:
      'Cocok untuk hunian di Cengkareng Timur, Cengkareng Barat, Kapuk, dan Duri Kosambi yang butuh pemasangan praktis.',
    kecamatanList: ['Cengkareng Barat', 'Cengkareng Timur', 'Kapuk', 'Duri Kosambi', 'Kedaung Kali Angke', 'Rawa Buaya'],
    popularUseCase: 'Apartemen, rumah & ruko usaha',
    metaTitle: 'Pasang XL SATU FWA Cengkareng & Kapuk Jakarta Barat',
    metaDescription:
      'Cek jaringan XL SATU FWA di Cengkareng, Kapuk, Duri Kosambi & Rawa Buaya. Gratis pemasangan & bonus 3 bulan Vidio Lite.',
  },
  {
    slug: 'duren-sawit',
    name: 'Duren Sawit (Jaktim)',
    shortName: 'Duren Sawit',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA untuk rumah keluarga dan usaha rumahan di kawasan Duren Sawit.',
    localNote:
      'Pilihan cepat untuk area Pondok Bambu, Klender, Malaka Jaya, dan Pondok Kelapa saat port kabel penuh.',
    kecamatanList: ['Duren Sawit', 'Pondok Bambu', 'Pondok Kelapa', 'Klender', 'Malaka Jaya', 'Malaka Sari'],
    popularUseCase: 'Rumah keluarga & usaha rumahan',
    metaTitle: 'Pasang XL SATU FWA Duren Sawit, Klender & Pondok Kelapa',
    metaDescription:
      'Layanan WiFi XL SATU FWA tanpa tarik kabel di Duren Sawit, Pondok Bambu, Pondok Kelapa & Klender Jakarta Timur.',
  },
  {
    slug: 'kemayoran',
    name: 'Kemayoran (Jakpus)',
    shortName: 'Kemayoran',
    group: 'Kawasan',
    summary: 'Internet wireless 5G rapi tanpa bor tembok untuk apartemen dan ruko di Kemayoran.',
    localNote:
      'Sangat cocok untuk penghuni apartemen dan kantor kecil di sekitar Sunter, Gunung Sahari, dan Cempaka Baru.',
    kecamatanList: ['Kemayoran', 'Gunung Sahari Selatan', 'Kebon Kosong', 'Harapan Mulya', 'Cempaka Baru', 'Sumur Batu'],
    popularUseCase: 'Apartemen, studio & kantor kecil',
    metaTitle: 'Pasang XL SATU FWA Kemayoran Jakarta Pusat | WiFi 5G',
    metaDescription:
      'Butuh WiFi tanpa kabel di apartemen atau rumah Kemayoran? Cek sinyal XL SATU FWA 50 & 100 Mbps gratis lewat WhatsApp.',
  },
  {
    slug: 'ciputat',
    name: 'Ciputat (Tangsel)',
    shortName: 'Ciputat',
    group: 'Kawasan',
    summary: 'Pemasangan XL SATU FWA untuk kos mahasiswa, rumah, dan ruko di kawasan Ciputat & Ciputat Timur.',
    localNote:
      'Banyak dipilih penghuni kos sekitar kampus dan perumahan di Rempoa, Cirendeu, dan Jombang.',
    kecamatanList: ['Ciputat', 'Ciputat Timur', 'Cirendeu', 'Rempoa', 'Jombang', 'Sawah Baru'],
    popularUseCase: 'Kos mahasiswa, rumah & UMKM',
    metaTitle: 'Pasang XL SATU FWA Ciputat, Rempoa & Cirendeu Tangsel',
    metaDescription:
      'Pasang WiFi XL SATU FWA tanpa tarik kabel di Ciputat, Ciputat Timur, Rempoa & Cirendeu Tangerang Selatan. Harga include PPN.',
  },
  {
    slug: 'sawangan',
    name: 'Sawangan (Depok)',
    shortName: 'Sawangan',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited untuk perumahan baru dan keluarga di Sawangan & Bojongsari.',
    localNote:
      'Cocok bagi penghuni cluster baru di Sawangan, Pengasinan, dan Bedahan yang belum terjangkau kabel fiber.',
    kecamatanList: ['Sawangan', 'Sawangan Baru', 'Pengasinan', 'Bedahan', 'Bojongsari', 'Kedaung'],
    popularUseCase: 'Cluster baru & rumah keluarga',
    metaTitle: 'Pasang XL SATU FWA Sawangan & Bojongsari Depok',
    metaDescription:
      'Cek jaringan XL SATU FWA di Sawangan, Pengasinan, Bedahan & Bojongsari Depok. Solusi WiFi 5G tanpa tarik kabel fiber.',
  },
];
