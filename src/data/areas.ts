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
  // 50 Tambahan Area Hyperlocal (Seluruh Jabodetabek)
  {
    slug: 'kebayoran-baru',
    name: 'Kebayoran Baru (Jaksel)',
    shortName: 'Kebayoran Baru',
    group: 'Kawasan',
    summary: 'Layanan pasang WiFi terdekat tanpa kabel fiber untuk hunian, kos, dan kantor kreatif di Kebayoran Baru.',
    localNote:
      'Sangat cocok untuk apartemen, rumah, hingga studio di sekitar Senopati, Blok M, dan Gandaria tanpa izin bor tembok.',
    kecamatanList: ['Selong', 'Gunung', 'Melawai', 'Pulo', 'Petogogan', 'Gandaria Utara', 'Cipete Utara'],
    popularUseCase: 'Apartemen, kos & studio kreatif',
    metaTitle: 'Pasang WiFi Terdekat Kebayoran Baru & Senopati Jaksel | XL SATU FWA',
    metaDescription:
      'Cari pasang WiFi terdekat di Kebayoran Baru, Blok M, Senopati & Gandaria Utara? Cek sinyal XL SATU FWA 5G gratis lewat WhatsApp.',
  },
  {
    slug: 'kebayoran-lama',
    name: 'Kebayoran Lama (Jaksel)',
    shortName: 'Kebayoran Lama',
    group: 'Kawasan',
    summary: 'Pasang WiFi rumah cepat tanpa tarik kabel di Kebayoran Lama, Permata Hijau, dan Pondok Pinang.',
    localNote:
      'Solusi praktis untuk rumah tinggal dan kontrakan sekitar Cidodol, Grogol Selatan, dan Cipulir yang butuh internet langsung aktif.',
    kecamatanList: ['Kebayoran Lama Utara', 'Kebayoran Lama Selatan', 'Pondok Pinang', 'Cipulir', 'Grogol Utara', 'Grogol Selatan'],
    popularUseCase: 'Rumah tinggal, kos & usaha',
    metaTitle: 'Pasang WiFi Terdekat Kebayoran Lama & Permata Hijau Jaksel',
    metaDescription:
      'Layanan pasang XL SATU FWA terdekat di Kebayoran Lama, Cipulir, Pondok Pinang & Permata Hijau. Gratis biaya pemasangan & cek sinyal.',
  },
  {
    slug: 'setiabudi',
    name: 'Setiabudi & Kuningan (Jaksel)',
    shortName: 'Setiabudi',
    group: 'Kawasan',
    summary: 'Internet wireless 5G praktis untuk apartemen, kos karyawan, dan kantor kecil di Setiabudi & Kuningan.',
    localNote:
      'Banyak penghuni apartemen dan kos di Karet Kuningan, Pasar Manggis, dan Menteng Atas memilih WiFi tanpa kabel agar instalasi cepat.',
    kecamatanList: ['Setiabudi', 'Karet', 'Karet Semanggi', 'Karet Kuningan', 'Kuningan Timur', 'Menteng Atas', 'Pasar Manggis'],
    popularUseCase: 'Apartemen, kos karyawan & kantor',
    metaTitle: 'Pasang WiFi Terdekat Setiabudi & Kuningan Jaksel | XL SATU FWA',
    metaDescription:
      'Butuh pasang WiFi terdekat tanpa bor tembok di Setiabudi, Kuningan & Karet? Cek jaringan XL SATU FWA 50–100 Mbps via WhatsApp.',
  },
  {
    slug: 'mampang-prapatan',
    name: 'Mampang & Kemang (Jaksel)',
    shortName: 'Mampang',
    group: 'Kawasan',
    summary: 'Pasang WiFi unlimited tanpa tarik kabel untuk rumah, kos, dan kafe di Mampang Prapatan & Kemang.',
    localNote:
      'Cocok untuk hunian dan usaha di Bangka, Pela Mampang, dan Tegal Parang yang ingin internet cepat tanpa menunggu teknisi kabel.',
    kecamatanList: ['Mampang Prapatan', 'Bangka', 'Pela Mampang', 'Tegal Parang', 'Kuningan Barat'],
    popularUseCase: 'Kafe, kos & rumah tinggal',
    metaTitle: 'Pasang WiFi Terdekat Mampang & Kemang Jaksel | XL SATU FWA',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Mampang Prapatan, Kemang, Bangka & Pela Mampang Jaksel. Include PPN & gratis pasang.',
  },
  {
    slug: 'pancoran',
    name: 'Pancoran & Kalibata (Jaksel)',
    shortName: 'Pancoran',
    group: 'Kawasan',
    summary: 'Solusi WiFi cepat tanpa kabel fiber untuk apartemen Kalibata, rumah, dan kos di wilayah Pancoran.',
    localNote:
      'Pilihan tepat bagi penghuni apartemen dan kos sekitar Kalibata, Rawajati, dan Duren Tiga karena cukup colok listrik langsung jalan.',
    kecamatanList: ['Pancoran', 'Kalibata', 'Rawajati', 'Duren Tiga', 'Pengadegan', 'Cikoko'],
    popularUseCase: 'Apartemen Kalibata, kos & WFH',
    metaTitle: 'Pasang WiFi Terdekat Pancoran & Kalibata Jaksel | XL SATU FWA',
    metaDescription:
      'Pasang WiFi terdekat tanpa kabel di Pancoran, Kalibata, Rawajati & Duren Tiga Jaksel. Cek sinyal XL SATU FWA gratis lewat WA.',
  },
  {
    slug: 'grogol-petamburan',
    name: 'Grogol & Tanjung Duren (Jakbar)',
    shortName: 'Grogol',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat untuk kos mahasiswa, apartemen, dan ruko di Grogol Petamburan & Tanjung Duren.',
    localNote:
      'Favorit mahasiswa dan karyawan di sekitar Jelambar, Tomang, dan Tanjung Duren yang butuh WiFi unlimited tanpa ribet izin kabel.',
    kecamatanList: ['Grogol', 'Tanjung Duren Utara', 'Tanjung Duren Selatan', 'Tomang', 'Jelambar', 'Jelambar Baru', 'Wijaya Kusuma'],
    popularUseCase: 'Kos mahasiswa, apartemen & ruko',
    metaTitle: 'Pasang WiFi Terdekat Grogol & Tanjung Duren Jakbar | XL SATU FWA',
    metaDescription:
      'Cari pasang WiFi terdekat di Grogol, Tanjung Duren, Tomang & Jelambar Jakarta Barat? Cek sinyal XL SATU FWA 5G gratis via WA.',
  },
  {
    slug: 'kembangan',
    name: 'Kembangan & Puri Indah (Jakbar)',
    shortName: 'Kembangan',
    group: 'Kawasan',
    summary: 'Internet rumah 5G tanpa tarik kabel untuk perumahan, cluster, dan ruko di Kembangan & Puri Indah.',
    localNote:
      'Ideal untuk area Meruya, Joglo, dan Srengseng yang membutuhkan koneksi stabil untuk keluarga dan WFH.',
    kecamatanList: ['Kembangan Selatan', 'Kembangan Utara', 'Meruya Utara', 'Meruya Selatan', 'Joglo', 'Srengseng'],
    popularUseCase: 'Perumahan, cluster & WFH',
    metaTitle: 'Pasang WiFi Terdekat Kembangan & Puri Indah Jakbar | XL SATU FWA',
    metaDescription:
      'Layanan pasang WiFi terdekat di Kembangan, Meruya, Joglo & Srengseng Jakarta Barat. Paket XL SATU FWA sudah termasuk PPN.',
  },
  {
    slug: 'palmerah',
    name: 'Palmerah & Slipi (Jakbar)',
    shortName: 'Palmerah',
    group: 'Kawasan',
    summary: 'Pasang WiFi tanpa kabel fiber untuk kos, kontrakan, dan kantor kecil di Palmerah, Slipi & Kemanggisan.',
    localNote:
      'Praktis untuk kawasan kampus dan perkantoran sekitar Kemanggisan, Kota Bambu, dan Jatipulo.',
    kecamatanList: ['Palmerah', 'Slipi', 'Kemanggisan', 'Kota Bambu Utara', 'Kota Bambu Selatan', 'Jatipulo'],
    popularUseCase: 'Kos mahasiswa, kantor & rumah',
    metaTitle: 'Pasang WiFi Terdekat Palmerah, Slipi & Kemanggisan Jakbar',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Palmerah, Slipi, Kemanggisan & Kota Bambu Jakarta Barat. Gratis pasang & cek sinyal via WA.',
  },
  {
    slug: 'kalideres',
    name: 'Kalideres & Citra Garden (Jakbar)',
    shortName: 'Kalideres',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited hingga 100 Mbps untuk perumahan dan ruko di wilayah Kalideres.',
    localNote:
      'Banyak dipakai warga Pegadungan, Semanan, dan Tegal Alur saat slot kabel fiber penuh atau butuh aktivasi cepat.',
    kecamatanList: ['Kalideres', 'Pegadungan', 'Semanan', 'Tegal Alur', 'Kamal'],
    popularUseCase: 'Perumahan, ruko & kontrakan',
    metaTitle: 'Pasang WiFi Terdekat Kalideres & Citra Garden Jakbar',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Kalideres, Pegadungan, Semanan & Tegal Alur Jakbar. Unlimited tanpa tarik kabel fiber.',
  },
  {
    slug: 'taman-sari',
    name: 'Taman Sari & Mangga Besar (Jakbar)',
    shortName: 'Taman Sari',
    group: 'Kawasan',
    summary: 'Pasang WiFi cepat tanpa bor tembok untuk ruko, usaha online, dan hunian di Taman Sari & Mangga Besar.',
    localNote:
      'Praktis untuk gedung lama dan ruko padat di sekitar Glodok, Pinangsia, dan Krukut yang sulit menarik kabel baru.',
    kecamatanList: ['Taman Sari', 'Mangga Besar', 'Glodok', 'Pinangsia', 'Krukut', 'Maphar', 'Tangki'],
    popularUseCase: 'Ruko, toko online & apartemen',
    metaTitle: 'Pasang WiFi Terdekat Taman Sari & Mangga Besar Jakbar',
    metaDescription:
      'Butuh WiFi tanpa kabel di Taman Sari, Mangga Besar, Glodok & Pinangsia? Cek sinyal XL SATU FWA gratis lewat WhatsApp.',
  },
  {
    slug: 'cakung',
    name: 'Cakung & JGC (Jaktim)',
    shortName: 'Cakung',
    group: 'Kawasan',
    summary: 'Layanan pasang WiFi terdekat untuk perumahan modern, cluster JGC, dan kontrakan di Cakung.',
    localNote:
      'Alternatif cepat untuk warga Penggilingan, Pulo Gebang, dan Ujung Menteng tanpa perlu menunggu jadwal tarik kabel.',
    kecamatanList: ['Cakung Barat', 'Cakung Timur', 'Penggilingan', 'Pulo Gebang', 'Ujung Menteng', 'Jatinegara Kaum'],
    popularUseCase: 'Cluster JGC, rumah & kontrakan',
    metaTitle: 'Pasang WiFi Terdekat Cakung & Jakarta Garden City Jaktim',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Cakung, Penggilingan, Pulo Gebang & Ujung Menteng Jaktim. Harga sudah termasuk PPN.',
  },
  {
    slug: 'jatinegara',
    name: 'Jatinegara (Jaktim)',
    shortName: 'Jatinegara',
    group: 'Kawasan',
    summary: 'Pasang WiFi tanpa kabel fiber untuk rumah tinggal, kos, dan ruko di Jatinegara & Kampung Melayu.',
    localNote:
      'Sangat membantu untuk area Cipinang, Bidara Cina, dan Bali Mester yang butuh internet stabil dan pemasangan rapi.',
    kecamatanList: ['Bali Mester', 'Kampung Melayu', 'Bidara Cina', 'Cipinang Cempedak', 'Cipinang Besar', 'Rawa Bunga'],
    popularUseCase: 'Rumah tinggal, kos & ruko',
    metaTitle: 'Pasang WiFi Terdekat Jatinegara & Cipinang Jaktim',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Jatinegara, Cipinang, Kampung Melayu & Bidara Cina. Cek sinyal 5G gratis via WhatsApp.',
  },
  {
    slug: 'pasar-rebo',
    name: 'Pasar Rebo & Cijantung (Jaktim)',
    shortName: 'Pasar Rebo',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited untuk perumahan keluarga dan UMKM di Pasar Rebo, Cijantung & Kalisari.',
    localNote:
      'Cocok untuk hunian sekitar Gedong, Baru, dan Pekayon yang ingin proses daftar cepat lewat WhatsApp.',
    kecamatanList: ['Cijantung', 'Kalisari', 'Pekayon', 'Baru', 'Gedong'],
    popularUseCase: 'Rumah keluarga & usaha rumahan',
    metaTitle: 'Pasang WiFi Terdekat Pasar Rebo & Cijantung Jaktim',
    metaDescription:
      'Cari pasang WiFi terdekat di Pasar Rebo, Cijantung, Kalisari & Pekayon Jaktim? Cek jaringan XL SATU FWA gratis lewat WA.',
  },
  {
    slug: 'kramat-jati',
    name: 'Kramat Jati & Condet (Jaktim)',
    shortName: 'Kramat Jati',
    group: 'Kawasan',
    summary: 'Pasang WiFi rumah cepat tanpa tarik kabel di Kramat Jati, Condet, Cawang & Dukuh.',
    localNote:
      'Praktis untuk rumah tinggal dan kontrakan di Batu Ampar, Cililitan, dan Balekambang tanpa ribet instalasi kabel.',
    kecamatanList: ['Kramat Jati', 'Batu Ampar', 'Balekambang', 'Cililitan', 'Cawang', 'Dukuh', 'Tengah'],
    popularUseCase: 'Rumah keluarga, kos & kontrakan',
    metaTitle: 'Pasang WiFi Terdekat Kramat Jati, Condet & Cawang Jaktim',
    metaDescription:
      'Layanan XL SATU FWA terdekat di Kramat Jati, Condet, Batu Ampar, Cililitan & Cawang Jaktim. Unlimited include PPN.',
  },
  {
    slug: 'ciracas',
    name: 'Ciracas & Cibubur (Jaktim)',
    shortName: 'Ciracas',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa kabel fiber untuk perumahan keluarga di Ciracas, Kelapa Dua Wetan & Cibubur.',
    localNote:
      'Banyak dipilih warga sekitar Rambutan dan Susukan yang membutuhkan koneksi internet stabil untuk WFH dan belajar.',
    kecamatanList: ['Ciracas', 'Cibubur', 'Kelapa Dua Wetan', 'Rambutan', 'Susukan'],
    popularUseCase: 'Perumahan keluarga & WFH',
    metaTitle: 'Pasang WiFi Terdekat Ciracas & Cibubur Jaktim | XL SATU FWA',
    metaDescription:
      'Pasang WiFi terdekat tanpa kabel di Ciracas, Cibubur, Kelapa Dua Wetan & Rambutan Jaktim. Cek sinyal gratis via WhatsApp.',
  },
  {
    slug: 'pulo-gadung',
    name: 'Pulo Gadung & Rawamangun (Jaktim)',
    shortName: 'Rawamangun',
    group: 'Kawasan',
    summary: 'Internet wireless 5G untuk kos mahasiswa, rumah, dan kantor kecil di Pulo Gadung & Rawamangun.',
    localNote:
      'Cocok untuk area Kayu Putih, Pisangan Timur, dan Jati yang butuh WiFi cepat tanpa perlu melubangi dinding.',
    kecamatanList: ['Pulo Gadung', 'Rawamangun', 'Kayu Putih', 'Jati', 'Pisangan Timur', 'Cipinang'],
    popularUseCase: 'Kos mahasiswa, rumah & kantor',
    metaTitle: 'Pasang WiFi Terdekat Pulo Gadung & Rawamangun Jaktim',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Rawamangun, Pulo Gadung, Kayu Putih & Pisangan Timur Jaktim. Gratis pasang via WA.',
  },
  {
    slug: 'menteng',
    name: 'Menteng & Cikini (Jakpus)',
    shortName: 'Menteng',
    group: 'Kawasan',
    summary: 'Pasang WiFi cepat tanpa bor tembok untuk hunian, studio, dan kantor di Menteng & Cikini.',
    localNote:
      'Sangat ideal bagi rumah lama, apartemen, maupun ruang kerja di Pegangsaan, Gondangdia, dan Kebon Sirih.',
    kecamatanList: ['Menteng', 'Pegangsaan', 'Cikini', 'Kebon Sirih', 'Gondangdia'],
    popularUseCase: 'Kantor kecil, apartemen & studio',
    metaTitle: 'Pasang WiFi Terdekat Menteng & Cikini Jakpus | XL SATU FWA',
    metaDescription:
      'Layanan pasang WiFi terdekat tanpa kabel di Menteng, Cikini, Gondangdia & Kebon Sirih Jakarta Pusat. Cek jaringan via WA.',
  },
  {
    slug: 'tanah-abang',
    name: 'Tanah Abang & Benhil (Jakpus)',
    shortName: 'Tanah Abang',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa tarik kabel untuk apartemen, kos karyawan, dan ruko di Tanah Abang & Bendungan Hilir.',
    localNote:
      'Mendukung kebutuhan usaha online dan WFH di Karet Tengsin, Kebon Kacang, dan Petamburan dengan aktivasi cepat.',
    kecamatanList: ['Tanah Abang', 'Bendungan Hilir', 'Karet Tengsin', 'Kebon Melati', 'Kebon Kacang', 'Petamburan'],
    popularUseCase: 'Ruko, toko online & kos karyawan',
    metaTitle: 'Pasang WiFi Terdekat Tanah Abang & Benhil Jakpus | XL SATU FWA',
    metaDescription:
      'Cari pasang WiFi terdekat di Tanah Abang, Bendungan Hilir, Karet Tengsin & Kebon Kacang? Cek sinyal XL SATU FWA gratis via WA.',
  },
  {
    slug: 'cempaka-putih',
    name: 'Cempaka Putih (Jakpus)',
    shortName: 'Cempaka Putih',
    group: 'Kawasan',
    summary: 'Pasang WiFi 5G praktis tanpa kabel untuk rumah tinggal, kos, dan ruko di Cempaka Putih.',
    localNote:
      'Praktis untuk hunian di Cempaka Putih Barat, Cempaka Putih Timur, dan Rawasari yang ingin internet langsung pakai.',
    kecamatanList: ['Cempaka Putih Barat', 'Cempaka Putih Timur', 'Rawasari'],
    popularUseCase: 'Rumah tinggal, kos & usaha',
    metaTitle: 'Pasang WiFi Terdekat Cempaka Putih & Rawasari Jakpus',
    metaDescription:
      'Pasang XL SATU FWA terdekat di Cempaka Putih Barat, Timur & Rawasari Jakarta Pusat. Harga sudah termasuk PPN & gratis pasang.',
  },
  {
    slug: 'senen',
    name: 'Senen & Salemba (Jakpus)',
    shortName: 'Senen',
    group: 'Kawasan',
    summary: 'Internet wireless cepat untuk kos mahasiswa, apartemen, dan kantor kecil di Senen & Salemba.',
    localNote:
      'Pilihan praktis bagi penghuni sekitar Kwitang, Kenari, dan Kramat tanpa harus menunggu antrean tarik kabel fiber.',
    kecamatanList: ['Senen', 'Kwitang', 'Kenari', 'Paseban', 'Kramat', 'Bungur'],
    popularUseCase: 'Kos mahasiswa, apartemen & kantor',
    metaTitle: 'Pasang WiFi Terdekat Senen & Salemba Jakpus | XL SATU FWA',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Senen, Salemba, Kwitang, Kenari & Paseban Jakpus. WiFi unlimited tanpa tarik kabel.',
  },
  {
    slug: 'tanjung-priok',
    name: 'Tanjung Priok & Sunter Jaya (Jakut)',
    shortName: 'Tanjung Priok',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat untuk rumah tinggal, kos karyawan, dan ruko di Tanjung Priok & Sunter Jaya.',
    localNote:
      'Cocok untuk hunian sekitar Sunter Agung, Kebon Bawang, dan Sungai Bambu yang butuh koneksi stabil tanpa ribet kabel.',
    kecamatanList: ['Tanjung Priok', 'Sunter Jaya', 'Sunter Agung', 'Kebon Bawang', 'Sungai Bambu', 'Warakas'],
    popularUseCase: 'Rumah tinggal, kos & ruko',
    metaTitle: 'Pasang WiFi Terdekat Tanjung Priok & Sunter Jaya Jakut',
    metaDescription:
      'Layanan pasang WiFi terdekat di Tanjung Priok, Sunter Jaya, Sunter Agung & Kebon Bawang Jakarta Utara. Cek sinyal via WA.',
  },
  {
    slug: 'penjaringan',
    name: 'Penjaringan & PIK (Jakut)',
    shortName: 'Penjaringan',
    group: 'Kawasan',
    summary: 'Solusi WiFi 5G tanpa tarik kabel untuk apartemen, cluster PIK, dan ruko usaha di Penjaringan.',
    localNote:
      'Sangat membantu untuk unit apartemen di Pluit, Kapuk Muara, dan Pantai Indah Kapuk karena tidak perlu bor dinding.',
    kecamatanList: ['Penjaringan', 'Pluit', 'Pejagalan', 'Kapuk Muara', 'Kamal Muara'],
    popularUseCase: 'Apartemen, ruko & cluster PIK',
    metaTitle: 'Pasang WiFi Terdekat Penjaringan, Pluit & PIK Jakut',
    metaDescription:
      'Pasang XL SATU FWA terdekat di Penjaringan, Pluit, Kapuk Muara & PIK Jakarta Utara. Cek sinyal gratis lewat WhatsApp.',
  },
  {
    slug: 'koja',
    name: 'Koja (Jakut)',
    shortName: 'Koja',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited tanpa kabel fiber untuk hunian dan usaha kecil di wilayah Koja.',
    localNote:
      'Cek sinyal langsung di titik rumah sekitar Tugu Utara, Tugu Selatan, Rawa Badak, dan Lagoa sebelum aktivasi.',
    kecamatanList: ['Koja', 'Tugu Utara', 'Tugu Selatan', 'Rawa Badak Utara', 'Rawa Badak Selatan', 'Lagoa'],
    popularUseCase: 'Rumah keluarga & usaha rumahan',
    metaTitle: 'Pasang WiFi Terdekat Koja & Rawa Badak Jakarta Utara',
    metaDescription:
      'Cari pasang WiFi terdekat di Koja, Tugu Utara, Tugu Selatan, Rawa Badak & Lagoa Jakut? Cek XL SATU FWA gratis via WA.',
  },
  {
    slug: 'cilincing',
    name: 'Cilincing & Marunda (Jakut)',
    shortName: 'Cilincing',
    group: 'Kawasan',
    summary: 'Pasang WiFi wireless cepat untuk perumahan, kontrakan, dan ruko di Cilincing, Semper & Marunda.',
    localNote:
      'Alternatif andal untuk area Rorotan dan Sukapura saat jaringan kabel fiber penuh atau belum masuk blok rumah.',
    kecamatanList: ['Cilincing', 'Semper Barat', 'Semper Timur', 'Sukapura', 'Rorotan', 'Marunda'],
    popularUseCase: 'Perumahan, kontrakan & ruko',
    metaTitle: 'Pasang WiFi Terdekat Cilincing, Semper & Marunda Jakut',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Cilincing, Semper, Rorotan, Sukapura & Marunda Jakarta Utara. Include PPN & gratis pasang.',
  },
  {
    slug: 'bogor-tengah',
    name: 'Bogor Tengah & Pajajaran',
    shortName: 'Bogor Tengah',
    group: 'Kawasan',
    summary: 'Pasang WiFi tanpa kabel fiber untuk rumah, kos mahasiswa, dan kafe di Bogor Tengah & Pajajaran.',
    localNote:
      'Ideal untuk area sekitar Babakan, Sempur, Gudang, dan Ciwaringin yang menginginkan pemasangan rapi tanpa bor tembok.',
    kecamatanList: ['Paledang', 'Gudang', 'Babakan', 'Sempur', 'Ciwaringin', 'Tegallega'],
    popularUseCase: 'Kos, kafe & rumah tinggal',
    metaTitle: 'Pasang WiFi Terdekat Bogor Tengah & Pajajaran | XL SATU FWA',
    metaDescription:
      'Layanan pasang WiFi terdekat di Bogor Tengah, Pajajaran, Babakan & Sempur. Paket XL SATU FWA unlimited include PPN.',
  },
  {
    slug: 'bogor-barat',
    name: 'Bogor Barat & Dramaga',
    shortName: 'Bogor Barat',
    group: 'Kawasan',
    summary: 'Solusi WiFi cepat untuk perumahan, kos mahasiswa IPB, dan usaha di Bogor Barat & Dramaga.',
    localNote:
      'Banyak dipilih mahasiswa dan keluarga sekitar Cilendek, Loji, Sindangbarang, dan Semplak karena praktis colok langsung pakai.',
    kecamatanList: ['Cilendek Barat', 'Cilendek Timur', 'Sindangbarang', 'Loji', 'Semplak', 'Bubulak'],
    popularUseCase: 'Kos mahasiswa, rumah & UMKM',
    metaTitle: 'Pasang WiFi Terdekat Bogor Barat & Dramaga | XL SATU FWA',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Bogor Barat, Dramaga, Cilendek & Bubulak. Cocok untuk kos & rumah tanpa tarik kabel.',
  },
  {
    slug: 'bogor-utara',
    name: 'Bogor Utara & Sentul',
    shortName: 'Bogor Utara',
    group: 'Kawasan',
    summary: 'Pasang WiFi 5G tanpa tarik kabel untuk perumahan, cluster, dan hunian baru di Bogor Utara & Sentul.',
    localNote:
      'Cocok untuk warga Bantarjati, Cibuluh, Tanah Baru, hingga kawasan Sentul yang membutuhkan WiFi cepat untuk WFH.',
    kecamatanList: ['Bantarjati', 'Cibuluh', 'Tanah Baru', 'Kedunghalang', 'Ciparigi', 'Tegal Gundil'],
    popularUseCase: 'Cluster modern, WFH & rumah',
    metaTitle: 'Pasang WiFi Terdekat Bogor Utara & Sentul | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Bogor Utara, Bantarjati, Tanah Baru & Sentul. Cek sinyal gratis lewat WhatsApp.',
  },
  {
    slug: 'tanah-sareal',
    name: 'Tanah Sareal & Yasmin (Bogor)',
    shortName: 'Tanah Sareal',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited untuk perumahan Yasmin, Kayumanis, dan seluruh kecamatan Tanah Sareal.',
    localNote:
      'Alternatif cepat bagi perumahan berkembang di Cimanggu, Kencana, dan Kedung Badak saat slot kabel penuh.',
    kecamatanList: ['Tanah Sareal', 'Kayumanis', 'Kencana', 'Kedung Badak', 'Cibadak', 'Kebon Pedes'],
    popularUseCase: 'Perumahan keluarga & cluster baru',
    metaTitle: 'Pasang WiFi Terdekat Tanah Sareal & Yasmin Bogor',
    metaDescription:
      'Cari pasang WiFi terdekat di Tanah Sareal, Taman Yasmin, Kedung Badak & Kayumanis Bogor? Cek XL SATU FWA via WA.',
  },
  {
    slug: 'gunung-putri',
    name: 'Gunung Putri & Kota Wisata',
    shortName: 'Gunung Putri',
    group: 'Kawasan',
    summary: 'Pasang WiFi tanpa kabel fiber untuk perumahan Kota Wisata, Legenda Wisata, dan Gunung Putri.',
    localNote:
      'Ideal bagi hunian cluster di Ciangsana, Wanaherang, dan Bojong Kulur yang butuh internet aktif cepat tanpa tarik kabel.',
    kecamatanList: ['Gunung Putri', 'Ciangsana', 'Bojong Kulur', 'Wanaherang', 'Cicadas', 'Tlajung Udik'],
    popularUseCase: 'Cluster baru, WFH & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Gunung Putri & Kota Wisata Bogor',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Gunung Putri, Kota Wisata, Ciangsana & Bojong Kulur. Gratis biaya pemasangan.',
  },
  {
    slug: 'cileungsi',
    name: 'Cileungsi & Harvest City (Bogor)',
    shortName: 'Cileungsi',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited untuk perumahan baru dan keluarga di Cileungsi & Harvest City.',
    localNote:
      'Sangat membantu blok perumahan di Metland Cileungsi, Limus Nunggal, dan Mekarsari yang belum terjangkau jaringan fiber.',
    kecamatanList: ['Cileungsi', 'Cileungsi Kidul', 'Limus Nunggal', 'Mekarsari', 'Cipenjo', 'Pasir Angin'],
    popularUseCase: 'Perumahan baru & non-fiber',
    metaTitle: 'Pasang WiFi Terdekat Cileungsi & Harvest City Bogor',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Cileungsi, Harvest City, Limus Nunggal & Mekarsari. Unlimited tanpa tarik kabel fiber.',
  },
  {
    slug: 'pancoran-mas',
    name: 'Pancoran Mas (Depok)',
    shortName: 'Pancoran Mas',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat untuk rumah, ruko, dan kontrakan di Pancoran Mas & Depok Lama.',
    localNote:
      'Mencakup area Depok Jaya, Rangkapan Jaya, dan Mampang dengan proses cek sinyal gratis langsung lewat WhatsApp.',
    kecamatanList: ['Pancoran Mas', 'Depok', 'Depok Jaya', 'Mampang', 'Rangkapan Jaya', 'Rangkapan Jaya Baru'],
    popularUseCase: 'Rumah tinggal, ruko & UMKM',
    metaTitle: 'Pasang WiFi Terdekat Pancoran Mas & Depok Lama | XL SATU FWA',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Pancoran Mas, Depok Jaya, Rangkapan Jaya & Mampang Depok. Include PPN & gratis pasang.',
  },
  {
    slug: 'sukmajaya',
    name: 'Sukmajaya (Depok)',
    shortName: 'Sukmajaya',
    group: 'Kawasan',
    summary: 'Internet rumah 5G tanpa tarik kabel untuk perumahan dan kos di Sukmajaya & Depok Timur.',
    localNote:
      'Praktis untuk keluarga dan pekerja WFH di Mekarjaya, Abadijaya, Baktijaya, dan Cisalak.',
    kecamatanList: ['Sukmajaya', 'Mekarjaya', 'Abadijaya', 'Baktijaya', 'Cisalak', 'Tirtajaya'],
    popularUseCase: 'Perumahan keluarga & WFH',
    metaTitle: 'Pasang WiFi Terdekat Sukmajaya & Depok Timur | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Sukmajaya, Mekarjaya, Abadijaya & Baktijaya Depok. Cek jaringan gratis via WA.',
  },
  {
    slug: 'cimanggis',
    name: 'Cimanggis (Depok)',
    shortName: 'Cimanggis',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa kabel fiber untuk rumah dan cluster di Cimanggis, Mekarsari & Harjamukti.',
    localNote:
      'Banyak dipakai penghuni perumahan di Tugu, Pasir Gunung Selatan, dan Curug yang butuh aktivasi internet cepat.',
    kecamatanList: ['Harjamukti', 'Mekarsari', 'Tugu', 'Pasir Gunung Selatan', 'Curug', 'Cisalak Pasar'],
    popularUseCase: 'Perumahan, cluster & kos',
    metaTitle: 'Pasang WiFi Terdekat Cimanggis & Harjamukti Depok',
    metaDescription:
      'Cari pasang WiFi terdekat di Cimanggis, Harjamukti, Mekarsari & Tugu Depok? Cek sinyal XL SATU FWA gratis lewat WhatsApp.',
  },
  {
    slug: 'cinere',
    name: 'Cinere & Limo (Depok)',
    shortName: 'Cinere',
    group: 'Kawasan',
    summary: 'Pasang WiFi unlimited tanpa bor tembok untuk rumah, townhouse, dan kos di Cinere & Limo.',
    localNote:
      'Cocok untuk kawasan Gandul, Pangkalan Jati, Meruyung, dan Krukut dengan kualitas jaringan dicek sebelum daftar.',
    kecamatanList: ['Cinere', 'Gandul', 'Pangkalan Jati', 'Limo', 'Meruyung', 'Krukut'],
    popularUseCase: 'Townhouse, rumah & WFH',
    metaTitle: 'Pasang WiFi Terdekat Cinere, Gandul & Limo Depok',
    metaDescription:
      'Layanan XL SATU FWA terdekat di Cinere, Gandul, Pangkalan Jati & Limo Depok. WiFi 5G tanpa tarik kabel, include PPN.',
  },
  {
    slug: 'tapos-cilodong',
    name: 'Tapos & Cilodong (Depok)',
    shortName: 'Tapos',
    group: 'Kawasan',
    summary: 'Internet rumah cepat tanpa tarik kabel untuk perumahan baru di Tapos, Cilodong & Jatimulya.',
    localNote:
      'Membantu warga Sukatani, Cilangkap, Kalibaru, dan Sukamaju yang belum tercover port kabel fiber.',
    kecamatanList: ['Tapos', 'Sukatani', 'Cilangkap', 'Cilodong', 'Kalibaru', 'Jatimulya'],
    popularUseCase: 'Perumahan baru & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Tapos & Cilodong Depok | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Tapos, Sukatani, Cilangkap, Cilodong & Jatimulya Depok. Gratis pasang & cek sinyal.',
  },
  {
    slug: 'cipondoh',
    name: 'Cipondoh & Green Lake (Tangerang)',
    shortName: 'Cipondoh',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat untuk cluster, perumahan, dan ruko di Cipondoh & Green Lake City.',
    localNote:
      'Praktis untuk hunian sekitar Poris Plawad, Gondrong, Petir, dan Ketapang tanpa perlu tarik kabel fiber baru.',
    kecamatanList: ['Cipondoh', 'Poris Plawad', 'Gondrong', 'Petir', 'Ketapang', 'Kenanga'],
    popularUseCase: 'Cluster modern, rumah & ruko',
    metaTitle: 'Pasang WiFi Terdekat Cipondoh & Green Lake Tangerang',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Cipondoh, Green Lake City, Poris Plawad & Gondrong Tangerang. Gratis cek sinyal via WA.',
  },
  {
    slug: 'ciledug',
    name: 'Ciledug & Larangan (Tangerang)',
    shortName: 'Ciledug',
    group: 'Kawasan',
    summary: 'Internet wireless 5G cepat untuk rumah keluarga, kontrakan, dan usaha di Ciledug & Larangan.',
    localNote:
      'Banyak dipilih warga Sudimara, Paninggilan, Tajur, dan Kreo karena proses pemasangan cepat tanpa bor tembok.',
    kecamatanList: ['Ciledug', 'Sudimara Barat', 'Paninggilan', 'Tajur', 'Larangan', 'Kreo'],
    popularUseCase: 'Rumah keluarga & toko online',
    metaTitle: 'Pasang WiFi Terdekat Ciledug & Larangan Tangerang',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Ciledug, Sudimara, Paninggilan, Larangan & Kreo Tangerang. Include PPN & gratis pasang.',
  },
  {
    slug: 'karawaci',
    name: 'Karawaci & Lippo Village',
    shortName: 'Karawaci',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa kabel fiber untuk apartemen, kos mahasiswa, dan rumah di Karawaci & Lippo Village.',
    localNote:
      'Ideal untuk kawasan Cimone, Bojong Jaya, Nusa Jaya, dan sekitar kampus tanpa repot izin penarikan kabel gedung.',
    kecamatanList: ['Karawaci', 'Cimone', 'Bojong Jaya', 'Nusa Jaya', 'Sumur Pacing', 'Pabuaran'],
    popularUseCase: 'Apartemen, kos mahasiswa & rumah',
    metaTitle: 'Pasang WiFi Terdekat Karawaci & Lippo Village Tangerang',
    metaDescription:
      'Cari pasang WiFi terdekat di Karawaci, Lippo Village, Cimone & Nusa Jaya? Cek sinyal XL SATU FWA 5G gratis lewat WhatsApp.',
  },
  {
    slug: 'kelapa-dua',
    name: 'Kelapa Dua & Gading Serpong',
    shortName: 'Gading Serpong',
    group: 'Kawasan',
    summary: 'Pasang WiFi 5G cepat untuk cluster Gading Serpong, apartemen, dan ruko di Kelapa Dua.',
    localNote:
      'Mendukung kebutuhan WFH dan usaha di Bojong Nangka, Bencongan, Curug Sangereng, dan Pakulonan Barat.',
    kecamatanList: ['Kelapa Dua', 'Bencongan', 'Bojong Nangka', 'Curug Sangereng', 'Pakulonan Barat'],
    popularUseCase: 'Cluster modern, apartemen & WFH',
    metaTitle: 'Pasang WiFi Terdekat Kelapa Dua & Gading Serpong Tangerang',
    metaDescription:
      'Layanan XL SATU FWA terdekat di Gading Serpong, Kelapa Dua, Bencongan & Bojong Nangka. WiFi tanpa tarik kabel fiber.',
  },
  {
    slug: 'cikupa',
    name: 'Cikupa & Citra Raya (Tangerang)',
    shortName: 'Cikupa',
    group: 'Kawasan',
    summary: 'Solusi WiFi unlimited tanpa tarik kabel untuk perumahan Citra Raya, kontrakan, dan ruko di Cikupa.',
    localNote:
      'Cocok untuk warga Bitung Jaya, Bojong, Budi Mulya, dan Talaga saat slot fiber penuh atau belum menjangkau blok.',
    kecamatanList: ['Cikupa', 'Bitung Jaya', 'Bojong', 'Budi Mulya', 'Talaga', 'Suka Mulya'],
    popularUseCase: 'Perumahan Citra Raya & kontrakan',
    metaTitle: 'Pasang WiFi Terdekat Cikupa & Citra Raya Tangerang',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Cikupa, Citra Raya, Bitung Jaya & Talaga Tangerang. Gratis biaya pemasangan via WA.',
  },
  {
    slug: 'pasar-kemis',
    name: 'Pasar Kemis & Rajeg (Tangerang)',
    shortName: 'Pasar Kemis',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited 50–100 Mbps untuk perumahan baru di Pasar Kemis, Kutabumi & Rajeg.',
    localNote:
      'Alternatif cepat bagi perumahan berkembang di Sindang Jaya, Sukamantri, dan Kutajaya tanpa antre tarik kabel.',
    kecamatanList: ['Pasar Kemis', 'Kutabumi', 'Kutajaya', 'Sukamantri', 'Sindang Jaya', 'Rajeg'],
    popularUseCase: 'Perumahan baru & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Pasar Kemis, Kutabumi & Rajeg',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Pasar Kemis, Kutabumi, Sindang Jaya & Rajeg Tangerang. Harga include PPN & gratis pasang.',
  },
  {
    slug: 'serpong-utara',
    name: 'Serpong Utara & Alam Sutera',
    shortName: 'Alam Sutera',
    group: 'Kawasan',
    summary: 'Pasang WiFi wireless 5G rapi untuk cluster Alam Sutera, apartemen, dan ruko di Serpong Utara.',
    localNote:
      'Sangat cocok untuk hunian di Pakulonan, Pondok Jagung, Jelupang, dan Paku Jaya tanpa perlu bor dinding.',
    kecamatanList: ['Pakulonan', 'Paku Jaya', 'Pondok Jagung', 'Jelupang', 'Lengkong Karya'],
    popularUseCase: 'Cluster Alam Sutera, apartemen & WFH',
    metaTitle: 'Pasang WiFi Terdekat Serpong Utara & Alam Sutera Tangsel',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Alam Sutera, Serpong Utara, Pakulonan & Pondok Jagung Tangsel. Cek sinyal gratis via WA.',
  },
  {
    slug: 'setu-tangsel',
    name: 'Setu & Muncul (Tangsel)',
    shortName: 'Setu',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited tanpa kabel fiber untuk hunian dan perumahan di kawasan Setu & Muncul.',
    localNote:
      'Praktis untuk warga Babakan, Kademangan, Kranggan, dan Bakti Jaya yang butuh aktivasi cepat dan harga transparan.',
    kecamatanList: ['Setu', 'Muncul', 'Babakan', 'Kademangan', 'Kranggan', 'Bakti Jaya'],
    popularUseCase: 'Perumahan, kos & WFH',
    metaTitle: 'Pasang WiFi Terdekat Setu & Muncul Tangsel | XL SATU FWA',
    metaDescription:
      'Layanan XL SATU FWA terdekat di Setu, Muncul, Babakan, Kademangan & Kranggan Tangerang Selatan. Cek jaringan via WA.',
  },
  {
    slug: 'bekasi-barat',
    name: 'Bekasi Barat & Kranji',
    shortName: 'Bekasi Barat',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat untuk perumahan, kontrakan, dan ruko di Bekasi Barat, Kranji & Bintara.',
    localNote:
      'Cocok untuk hunian di Kota Baru, Jakasampurna, dan Bintara Jaya yang ingin internet langsung pakai tanpa tarik kabel.',
    kecamatanList: ['Kranji', 'Bintara', 'Bintara Jaya', 'Jakasampurna', 'Kota Baru'],
    popularUseCase: 'Perumahan, kontrakan & UMKM',
    metaTitle: 'Pasang WiFi Terdekat Bekasi Barat, Kranji & Bintara',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Bekasi Barat, Kranji, Bintara & Jakasampurna. WiFi unlimited include PPN & gratis pasang.',
  },
  {
    slug: 'bekasi-timur',
    name: 'Bekasi Timur & Narogong',
    shortName: 'Bekasi Timur',
    group: 'Kawasan',
    summary: 'Solusi WiFi tanpa kabel fiber untuk perumahan keluarga di Bekasi Timur, Duren Jaya & Aren Jaya.',
    localNote:
      'Banyak dipakai warga Margahayu dan Bekasi Jaya sebagai alternatif cepat saat port kabel fiber penuh.',
    kecamatanList: ['Aren Jaya', 'Bekasi Jaya', 'Duren Jaya', 'Margahayu'],
    popularUseCase: 'Rumah keluarga & usaha rumahan',
    metaTitle: 'Pasang WiFi Terdekat Bekasi Timur & Margahayu | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Bekasi Timur, Aren Jaya, Duren Jaya & Margahayu. Cek sinyal 5G gratis via WhatsApp.',
  },
  {
    slug: 'bekasi-utara',
    name: 'Bekasi Utara & Harapan Indah',
    shortName: 'Harapan Indah',
    group: 'Kawasan',
    summary: 'Pasang WiFi 5G cepat untuk cluster Harapan Indah, perumahan, dan ruko di Bekasi Utara.',
    localNote:
      'Ideal untuk area Kaliabang Tengah, Harapan Baru, Perwira, dan Teluk Pucung yang membutuhkan koneksi stabil.',
    kecamatanList: ['Harapan Baru', 'Harapan Jaya', 'Kaliabang Tengah', 'Marga Mulya', 'Perwira', 'Teluk Pucung'],
    popularUseCase: 'Cluster Harapan Indah & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Bekasi Utara & Harapan Indah',
    metaDescription:
      'Cari pasang WiFi terdekat di Bekasi Utara, Harapan Indah, Kaliabang & Teluk Pucung? Cek jaringan XL SATU FWA gratis via WA.',
  },
  {
    slug: 'bekasi-selatan',
    name: 'Bekasi Selatan & Galaxy',
    shortName: 'Galaxy',
    group: 'Kawasan',
    summary: 'Internet wireless cepat tanpa bor tembok untuk apartemen, ruko, dan cluster Galaxy Bekasi Selatan.',
    localNote:
      'Praktis untuk kawasan Jakasetia, Jakamulya, Kayuringin Jaya, dan Pekayon Jaya dengan pemasangan rapi.',
    kecamatanList: ['Jakasetia', 'Jakamulya', 'Kayuringin Jaya', 'Marga Jaya', 'Pekayon Jaya'],
    popularUseCase: 'Apartemen, cluster Galaxy & ruko',
    metaTitle: 'Pasang WiFi Terdekat Bekasi Selatan & Galaxy | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Bekasi Selatan, Grand Galaxy, Jakasetia & Pekayon Jaya. Gratis biaya pemasangan.',
  },
  {
    slug: 'jatiasih',
    name: 'Jatiasih & Jatikramat (Bekasi)',
    shortName: 'Jatiasih',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited tanpa tarik kabel di Jatiasih, Jatikramat, Jatimekar & Jatisari.',
    localNote:
      'Membantu penghuni perumahan dan cluster di Jatiasih yang belum tercover kabel fiber atau butuh internet cepat aktif.',
    kecamatanList: ['Jatiasih', 'Jatikramat', 'Jatimekar', 'Jatiluhur', 'Jatirasa', 'Jatisari'],
    popularUseCase: 'Perumahan keluarga & cluster baru',
    metaTitle: 'Pasang WiFi Terdekat Jatiasih & Jatikramat Bekasi',
    metaDescription:
      'Cek sinyal XL SATU FWA terdekat di Jatiasih, Jatikramat, Jatimekar & Jatisari Bekasi. Include PPN & gratis pasang.',
  },
  {
    slug: 'pondok-gede',
    name: 'Pondok Gede & Jatiwaringin',
    shortName: 'Pondok Gede',
    group: 'Kawasan',
    summary: 'Pasang WiFi terdekat tanpa kabel fiber untuk rumah dan usaha di Pondok Gede & Jatiwaringin.',
    localNote:
      'Mencakup area Jaticempaka, Jatimakmur, dan Jatibening dengan proses pengecekan sinyal transparan via WhatsApp.',
    kecamatanList: ['Jaticempaka', 'Jatimakmur', 'Jatibening', 'Jatibening Baru', 'Jatiwaringin'],
    popularUseCase: 'Rumah tinggal, kos & ruko',
    metaTitle: 'Pasang WiFi Terdekat Pondok Gede & Jatiwaringin Bekasi',
    metaDescription:
      'Layanan XL SATU FWA terdekat di Pondok Gede, Jatiwaringin, Jatibening & Jatimakmur Bekasi. Cek jaringan gratis via WA.',
  },
  {
    slug: 'rawalumbu',
    name: 'Rawalumbu & Mustikajaya',
    shortName: 'Rawalumbu',
    group: 'Kawasan',
    summary: 'Internet rumah unlimited 50–100 Mbps untuk perumahan keluarga di Rawalumbu & Mustikajaya.',
    localNote:
      'Cocok untuk area Bojong Rawalumbu, Pengasinan, Sepanjang Jaya, dan Mustikasari yang butuh internet langsung aktif.',
    kecamatanList: ['Bojong Rawalumbu', 'Bojong Menteng', 'Pengasinan', 'Sepanjang Jaya', 'Mustikajaya', 'Mustikasari'],
    popularUseCase: 'Perumahan keluarga & UMKM',
    metaTitle: 'Pasang WiFi Terdekat Rawalumbu & Mustikajaya Bekasi',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Rawalumbu, Pengasinan, Sepanjang Jaya & Mustikajaya Bekasi. Gratis pasang via WA.',
  },
  // 8 Kawasan Kota Mandiri & Koridor Ramai Pilihan
  {
    slug: 'summarecon-bekasi',
    name: 'Summarecon Bekasi',
    shortName: 'Summarecon Bekasi',
    group: 'Kawasan',
    summary: 'Pasang WiFi 5G tanpa tarik kabel untuk apartemen, cluster, dan ruko bisnis di kawasan Summarecon Bekasi.',
    localNote:
      'Ideal bagi penghuni apartemen dan ruko baru di Summarecon Bekasi yang menginginkan instalasi bersih tanpa bor tembok dan aktivasi cepat.',
    kecamatanList: ['Marga Mulya', 'Harapan Mulya', 'Bekasi Utara', 'Medan Satria', 'Kaliabang Tengah'],
    popularUseCase: 'Apartemen, cluster modern & ruko',
    metaTitle: 'Pasang WiFi Terdekat Summarecon Bekasi | XL SATU FWA 5G',
    metaDescription:
      'Cari pasang WiFi tanpa kabel di apartemen atau cluster Summarecon Bekasi? Cek sinyal XL SATU FWA 50–100 Mbps gratis lewat WhatsApp.',
  },
  {
    slug: 'grand-wisata-bekasi',
    name: 'Grand Wisata Bekasi',
    shortName: 'Grand Wisata',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited tanpa tarik kabel fiber untuk cluster dan ruko di Grand Wisata Bekasi.',
    localNote:
      'Banyak dipakai penghuni cluster baru di sekitar Lambangsari dan Mustikajaya saat port fiber penuh atau butuh internet langsung aktif hari ini.',
    kecamatanList: ['Lambangsari', 'Lambangjaya', 'Tambun Selatan', 'Mustikajaya', 'Setu Bekasi'],
    popularUseCase: 'Cluster baru, WFH & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Grand Wisata Bekasi | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Grand Wisata Bekasi, Lambangsari & sekitarnya. Harga sudah termasuk PPN & gratis pasang.',
  },
  {
    slug: 'sentul-city',
    name: 'Sentul City (Bogor)',
    shortName: 'Sentul City',
    group: 'Kawasan',
    summary: 'Internet wireless 5G praktis untuk rumah tinggal, vila, apartemen, dan kafe di kawasan Sentul City.',
    localNote:
      'Sangat membantu di area Babakan Madang, Cipambuan, dan Citaringgul yang memiliki kontur perumahan berbukit dan tidak semua blok tercover fiber.',
    kecamatanList: ['Babakan Madang', 'Cipambuan', 'Citaringgul', 'Sumur Batu', 'Karang Tengah'],
    popularUseCase: 'Cluster modern, vila & WFH',
    metaTitle: 'Pasang WiFi Terdekat Sentul City Bogor | XL SATU FWA 5G',
    metaDescription:
      'Solusi WiFi cepat tanpa tarik kabel di Sentul City, Babakan Madang & Cipambuan Bogor. Cek sinyal XL SATU FWA gratis via WA.',
  },
  {
    slug: 'pik-2',
    name: 'PIK 2 (Pantai Indah Kapuk 2)',
    shortName: 'PIK 2',
    group: 'Kawasan',
    summary: 'Layanan pasang WiFi 5G tanpa bor tembok untuk cluster, apartemen, dan ruko baru di kawasan PIK 2.',
    localNote:
      'Pilihan cepat untuk pemilik ruko usaha dan penghuni cluster baru di Kosambi & Teluknaga yang butuh koneksi stabil tanpa menunggu jadwal tarik kabel.',
    kecamatanList: ['Kosambi', 'Dadap', 'Salembaran Jaya', 'Teluknaga', 'Kamal Muara'],
    popularUseCase: 'Ruko baru, cluster modern & apartemen',
    metaTitle: 'Pasang WiFi Terdekat PIK 2 & Kosambi | XL SATU FWA 5G',
    metaDescription:
      'Pasang WiFi tanpa kabel di PIK 2, Kosambi, Dadap & Teluknaga. Cek sinyal XL SATU FWA 50 & 100 Mbps gratis lewat WhatsApp.',
  },
  {
    slug: 'parung-bogor',
    name: 'Parung & Kemang (Bogor)',
    shortName: 'Parung',
    group: 'Kawasan',
    summary: 'Pasang WiFi rumah unlimited tanpa tarik kabel fiber untuk perumahan padat di Parung & Kemang Bogor.',
    localNote:
      'Koridor ramai penghubung Depok, Tangsel, dan Bogor — cocok untuk perumahan keluarga dan usaha rumahan di sekitar Waru, Cogreg, dan Kemang.',
    kecamatanList: ['Parung', 'Waru', 'Cogreg', 'Kemang', 'Atang Senjaya', 'Ciseeng'],
    popularUseCase: 'Perumahan keluarga & usaha rumahan',
    metaTitle: 'Pasang WiFi Terdekat Parung & Kemang Bogor | XL SATU FWA',
    metaDescription:
      'Cari pasang WiFi terdekat di Parung, Waru, Cogreg, Kemang & Ciseeng Bogor? Cek jaringan XL SATU FWA gratis lewat WhatsApp.',
  },
  {
    slug: 'babelan-bekasi',
    name: 'Babelan & Tarumajaya (Bekasi)',
    shortName: 'Babelan',
    group: 'Kawasan',
    summary: 'Solusi WiFi cepat tanpa kabel fiber untuk perumahan berkembang di Babelan, Kebalen & Tarumajaya.',
    localNote:
      'Alternatif praktis untuk ribuan rumah cluster di sebelah utara Bekasi saat slot jaringan fiber penuh atau belum masuk blok.',
    kecamatanList: ['Babelan Kota', 'Kebalen', 'Bahagia', 'Tarumajaya', 'Pantai Makmur', 'Segaramakmur'],
    popularUseCase: 'Perumahan baru & keluarga',
    metaTitle: 'Pasang WiFi Terdekat Babelan, Kebalen & Tarumajaya Bekasi',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Babelan, Kebalen, Bahagia & Tarumajaya Bekasi. Include PPN & gratis biaya pemasangan.',
  },
  {
    slug: 'ciawi-bogor',
    name: 'Ciawi & Gadog (Bogor)',
    shortName: 'Ciawi',
    group: 'Kawasan',
    summary: 'Internet rumah wireless 5G praktis untuk hunian, kos, dan ruko di kawasan Ciawi & Gadog Bogor.',
    localNote:
      'Cocok untuk rumah tinggal, kontrakan, dan penginapan kecil di sekitar Bendungan, Harjasari, dan Banjar Waru tanpa ribet tarik kabel.',
    kecamatanList: ['Ciawi', 'Bendungan', 'Banjar Waru', 'Harjasari', 'Gadog', 'Megamendung'],
    popularUseCase: 'Rumah tinggal, usaha & penginapan',
    metaTitle: 'Pasang WiFi Terdekat Ciawi & Gadog Bogor | XL SATU FWA',
    metaDescription:
      'Cek jaringan XL SATU FWA terdekat di Ciawi, Bendungan, Harjasari & Gadog Bogor. WiFi unlimited tanpa tarik kabel fiber.',
  },
  {
    slug: 'jonggol-bogor',
    name: 'Jonggol & Cariu (Kab. Bogor)',
    shortName: 'Jonggol',
    group: 'Kawasan',
    summary: 'Solusi WiFi rumah unlimited tanpa tarik kabel fiber untuk perumahan baru di Jonggol & sekitarnya.',
    localNote:
      'Banyak blok perumahan baru di Jonggol dan Sukamakmur belum tercover jaringan kabel — XL SATU FWA hadir sebagai solusi plug & play.',
    kecamatanList: ['Jonggol', 'Sukasirna', 'Singajaya', 'Sirnagalih', 'Sukamakmur', 'Cariu'],
    popularUseCase: 'Perumahan baru & area non-fiber',
    metaTitle: 'Pasang WiFi Terdekat Jonggol & Cariu Bogor | XL SATU FWA',
    metaDescription:
      'Pasang WiFi XL SATU FWA terdekat di Jonggol, Singajaya, Sukamakmur & Cariu Bogor. Solusi internet rumah tanpa tarik kabel.',
  },
];
