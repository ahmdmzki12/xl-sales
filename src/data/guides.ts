export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const guides: GuideArticle[] = [
  {
    slug: 'apa-itu-xl-satu-fwa',
    title: 'Apa Itu XL SATU FWA? Bedanya dengan WiFi Kabel Fiber',
    metaTitle: 'Apa Itu XL SATU FWA? Bedanya dengan WiFi Kabel Fiber',
    metaDescription:
      'Pahami cara kerja XL SATU FWA (Fixed Wireless Access) 5G, kelebihannya tanpa tarik kabel, dan perbandingannya dengan internet kabel fiber.',
    category: 'Dasar',
    readTime: '3 menit baca',
    excerpt:
      'Kenapa banyak rumah, kos, dan cluster baru di Jabodetabek beralih ke XL SATU FWA dibandingkan menunggu tarik kabel fiber.',
    sections: [
      {
        heading: 'Pengertian XL SATU FWA',
        paragraphs: [
          'XL SATU FWA (Fixed Wireless Access) adalah layanan internet rumah tanpa batas kuota (unlimited) yang menangkap sinyal nirkabel 5G langsung ke modem WiFi di rumah atau tempat usaha kamu.',
          'Karena tidak membutuhkan penarikan kabel fiber dari tiang ke dalam ruangan, proses pemasangannya jauh lebih praktis dan rapi.',
        ],
      },
      {
        heading: 'Perbedaan Utama dengan WiFi Kabel Fiber',
        paragraphs: [
          'Keduanya sama-sama menyediakan internet WiFi unlimited untuk banyak perangkat, tetapi jalur koneksinya berbeda:',
        ],
        bullets: [
          'Tidak perlu antre port/tiang fiber penuh di perumahan baru.',
          'Tidak perlu bor tembok atau izin penarikan kabel ke pengelola apartemen/kos.',
          'Perangkat sudah mendukung jaringan 5G dengan kecepatan hingga 100 Mbps.',
          'Harga sudah termasuk PPN, sewa modem WiFi, dan gratis biaya pemasangan.',
        ],
      },
      {
        heading: 'Siapa yang Paling Cocok Pakai?',
        paragraphs: [
          'Layanan ini sangat pas untuk penghuni kos, apartemen, kontrakan, ruko usaha kecil, maupun rumah tinggal di Jabodetabek yang belum terjangkau kabel fiber atau tidak mau ribet dengan instalasi kabel panjang.',
        ],
      },
    ],
  },
  {
    slug: 'bulanan-vs-bayar-3-dapat-4',
    title: 'Bulanan vs Bayar 3 Dapat 4 Bulan: Mana Lebih Hemat?',
    metaTitle: 'XL SATU FWA Bulanan vs Bayar 3 Dapat 4: Mana Lebih Hemat?',
    metaDescription:
      'Bandingkan hitungan asli paket XL SATU FWA 100 Mbps Bulanan (Rp243.090) dengan promo Bayar 3 Dapat 4 Bulan (gratis 1 bulan) agar tidak salah pilih.',
    category: 'Perbandingan',
    readTime: '3 menit baca',
    excerpt:
      'Penjelasan mudah arti promo Bayar 3, Dapat 4 Bulan beserta simulasi biaya per bulan agar kamu mudah membandingkan.',
    sections: [
      {
        heading: 'Apa Maksud Promo Bayar 3, Dapat 4 Bulan?',
        paragraphs: [
          'Artinya kamu cukup membayar biaya langganan untuk 3 bulan sekaligus di awal, dan langsung mendapatkan masa aktif internet selama 4 bulan penuh. Jadi 1 bulan ke-4 sepenuhnya gratis.',
          'Promo ini sebelumnya sering ditulis "Buy 3 Get 4", sehingga cukup membingungkan bagi sebagian pelanggan.',
        ],
      },
      {
        heading: 'Perbandingan Hitungan Asli per Bulan',
        paragraphs: [
          'Berikut simulasi biaya rata-rata per bulan (seluruh harga sudah termasuk PPN dan gratis pemasangan):',
        ],
        bullets: [
          '50 Mbps · Bayar 3, Dapat 4: total Rp721.500 untuk 4 bulan (setara Rp180.375/bulan).',
          '100 Mbps · Bulanan: Rp243.090 dibayar setiap bulan.',
          '100 Mbps · Bayar 3, Dapat 4: total Rp876.900 untuk 4 bulan (setara Rp219.225/bulan — hemat Rp23.865/bln dibanding paket bulanan).',
        ],
      },
      {
        heading: 'Saran Memilih Paket',
        paragraphs: [
          'Kalau baru pertama kali mencoba atau ingin pengeluaran ringan di awal, paket 100 Mbps Bulanan (Rp243.090) adalah pilihan paling fleksibel. Kalau pemakaian sudah pasti jangka menengah dan ingin biaya bulanan paling hemat, ambil paket Bayar 3, Dapat 4 Bulan.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-tanpa-kabel-kos-apartemen',
    title: 'Solusi WiFi Tanpa Tarik Kabel untuk Kos dan Apartemen',
    metaTitle: 'WiFi Tanpa Tarik Kabel untuk Kos & Apartemen Jabodetabek',
    metaDescription:
      'Tips memilih internet cepat tanpa bor tembok atau izin tarik kabel di kos, kontrakan, dan apartemen sekitar Jakarta, Depok, Tangsel, dan Bekasi.',
    category: 'Tips',
    readTime: '3 menit baca',
    excerpt:
      'Sering terkendala izin pemilik kos atau pengelola gedung saat mau pasang internet? Ini solusi praktisnya.',
    sections: [
      {
        heading: 'Kendala Umum Pasang Internet di Kos & Apartemen',
        paragraphs: [
          'Banyak penghuni kos di area kampus seperti Margonda/Depok, Cilandak/Jaksel, hingga apartemen di Jakpus dan Jakut mengalami dua kendala utama: pemilik properti melarang bor tembok dan hanya ada satu provider kabel tertentu di gedung tersebut.',
        ],
      },
      {
        heading: 'Kenapa FWA Lebih Fleksibel',
        paragraphs: [
          'Dengan XL SATU FWA, perangkat cukup ditempatkan dekat jendela atau area dengan sinyal terbaik lalu dicolok ke stopkontak. Tidak ada lubang paku atau tarikan kabel panjang di dinding kamar.',
        ],
        bullets: [
          'Aman untuk aturan sewa kamar kos atau unit apartemen.',
          'Koneksi unlimited untuk WFH, kuliah daring, dan streaming.',
          'Cek kualitas sinyal terlebih dahulu di titik alamatmu sebelum aktivasi.',
        ],
      },
    ],
  },
  {
    slug: 'cara-cek-sinyal-dan-daftar',
    title: 'Syarat, Cara Cek Sinyal, dan Alur Pasang XL SATU FWA',
    metaTitle: 'Cara Cek Sinyal & Syarat Pasang XL SATU FWA Jabodetabek',
    metaDescription:
      'Panduan lengkap syarat pendaftaran, pengecekan sinyal gratis lewat WhatsApp, dan tahapan pembayaran hingga XL SATU FWA aktif.',
    category: 'Panduan',
    readTime: '3 menit baca',
    excerpt:
      'Langkah singkat mulai dari kirim titik lokasi hingga internet 5G menyala di rumah atau tempat usaha.',
    sections: [
      {
        heading: 'Syarat Pendaftaran Umum',
        paragraphs: ['Dokumen yang perlu disiapkan sangat sederhana:'],
        bullets: [
          'Foto KTP yang masih berlaku.',
          'Nomor WhatsApp aktif dan alamat surel (email).',
          'Alamat lengkap atau titik lokasi (share location) untuk pengecekan sinyal.',
        ],
      },
      {
        heading: 'Tahapan dari Awal Sampai Aktif',
        paragraphs: ['Seluruh proses dilakukan berurutan supaya transparan:'],
        bullets: [
          '1. Kirim alamat/titik lokasi lewat WhatsApp untuk dicek kekuatan sinyalnya secara gratis.',
          '2. Jika lokasi mendukung, pilih paket (Bulanan atau Bayar 3, Dapat 4 Bulan).',
          '3. Lakukan pembayaran awal sesuai rincian resmi (sudah termasuk PPN).',
          '4. Proses pemasangan dan aktivasi dijadwalkan hingga modem WiFi siap digunakan.',
        ],
      },
    ],
  },
  {
    slug: 'bonus-vidio-lite-catchplay',
    title: 'Bonus 3 Bulan Vidio Lite & CATCHPLAY+ di XL SATU FWA',
    metaTitle: 'Bonus 3 Bulan Vidio Lite & CATCHPLAY+ XL SATU FWA',
    metaDescription:
      'Info lengkap bonus hiburan 3 bulan Vidio Lite dan CATCHPLAY+ untuk pelanggan baru paket XL SATU FWA 50 Mbps dan 100 Mbps.',
    category: 'Promo',
    readTime: '2 menit baca',
    excerpt:
      'Selain internet unlimited hingga 100 Mbps, setiap pemasangan baru juga berkesempatan menikmati bonus tontonan 3 bulan.',
    sections: [
      {
        heading: 'Apa Saja Bonus Hiburannya?',
        paragraphs: [
          'Selama periode promo, pemasangan baru XL SATU FWA (baik paket 50 Mbps maupun 100 Mbps) mendapatkan bonus langganan 3 bulan untuk:',
        ],
        bullets: [
          'Vidio Lite — cocok untuk menonton serial lokal, sinetron, dan tayangan hiburan harian.',
          'CATCHPLAY+ — pilihan film layar lebar dan serial internasional.',
        ],
      },
      {
        heading: 'Cara Klaim & Syarat',
        paragraphs: [
          'Setelah layanan internet aktif, tim kami akan membantu menginformasikan langkah aktivasi bonus sesuai syarat & ketentuan promo terbaru yang berlaku. Pastikan nomor HP dan email yang didaftarkan aktif.',
        ],
      },
    ],
  },
  {
    slug: 'xl-satu-fwa-50-vs-100-mbps',
    title: 'XL SATU FWA 50 Mbps vs 100 Mbps: Mana yang Cukup untuk Rumah?',
    metaTitle: 'XL SATU FWA 50 Mbps vs 100 Mbps: Mana yang Cocok?',
    metaDescription:
      'Bandingkan kebutuhan kecepatan 50 Mbps (Rp180rb-an/bln) vs 100 Mbps (Rp243.090/bln) di XL SATU FWA untuk jumlah HP, laptop, dan TV di rumah.',
    category: 'Perbandingan',
    readTime: '3 menit baca',
    excerpt:
      'Panduan cepat menentukan apakah cukup pakai 50 Mbps atau sebaiknya langsung pilih 100 Mbps sesuai pemakaian harian.',
    sections: [
      {
        heading: 'Kapan 50 Mbps Sudah Sangat Cukup?',
        paragraphs: [
          'Paket 50 Mbps (Bayar 3, Dapat 4 Bulan total Rp721.500 atau setara Rp180.375/bln) ideal untuk kos, apartemen studio, atau rumah kecil dengan 2–5 perangkat aktif secara bersamaan.',
        ],
        bullets: [
          'Browsing, media sosial, dan streaming Full HD lancar.',
          'Meeting online (Zoom/Google Meet) untuk 1–2 orang.',
          'Biaya bulanan rata-rata paling hemat.',
        ],
      },
      {
        heading: 'Kapan Sebaiknya Pilih 100 Mbps?',
        paragraphs: [
          'Jika di rumah ada Smart TV 4K, kamera CCTV, lebih dari satu orang WFH, atau sering unduh file besar, paket 100 Mbps jauh lebih lega — apalagi selisihnya tipis dibanding paket 50 Mbps.',
        ],
        bullets: [
          '100 Mbps Bulanan: Rp243.090/bulan (fleksibel bayar per bulan).',
          '100 Mbps Bayar 3, Dapat 4 Bulan: Rp876.900 (setara Rp219.225/bln).',
        ],
      },
    ],
  },
  {
    slug: 'wifi-rumah-untuk-wfh-dan-meeting',
    title: 'Rekomendasi WiFi Tanpa Kabel untuk WFH & Meeting Online',
    metaTitle: 'WiFi Tanpa Kabel untuk WFH & Meeting Online di Jabodetabek',
    metaDescription:
      'Tips memilih internet wireless 5G yang stabil untuk kerja dari rumah (WFH), Zoom/Meet, dan kirim file besar tanpa ribet tarik kabel fiber.',
    category: 'Tips',
    readTime: '3 menit baca',
    excerpt:
      'Hindari tethering kuota HP yang boros. Ini alasan XL SATU FWA 5G banyak dipilih pekerja remote di Jabodetabek.',
    sections: [
      {
        heading: 'Kenapa Kuota HP Sering Tidak Cukup untuk WFH?',
        paragraphs: [
          'Meeting video berjam-jam, berbagi layar, dan sinkronisasi cloud cepat menghabiskan kuota ponsel serta membuat baterai cepat panas. Dengan koneksi WiFi rumah unlimited, kerja jadi jauh lebih tenang.',
        ],
      },
      {
        heading: 'Keunggulan XL SATU FWA untuk Kerja Remote',
        paragraphs: ['Beberapa poin yang langsung terasa bagi pekerja WFH:'],
        bullets: [
          'Internet unlimited tanpa khawatir FUP harian cepat habis.',
          'Kecepatan hingga 100 Mbps dengan modem WiFi yang sudah mendukung 5G.',
          'Tidak perlu menunggu antrean teknisi tarik kabel saat baru pindah kontrakan atau kos.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-tanpa-kabel-cluster-baru',
    title: 'Slot Fiber Penuh di Perumahan Baru? Ini Alternatif WiFi 5G',
    metaTitle: 'Slot Fiber Penuh di Perumahan Baru? Alternatif WiFi XL SATU FWA',
    metaDescription:
      'Baru pindah ke cluster atau perumahan di Bekasi, Bogor, Tangerang, atau Depok tapi port fiber penuh? Cek solusi WiFi XL SATU FWA tanpa kabel.',
    category: 'Panduan',
    readTime: '3 menit baca',
    excerpt:
      'Solusi cepat bagi warga perumahan baru yang sudah terlanjur menempati rumah tapi jaringan kabel fiber belum tersedia.',
    sections: [
      {
        heading: 'Masalah Klasik di Cluster Baru Jabodetabek',
        paragraphs: [
          'Banyak penghuni perumahan baru di Cikarang, Tambun, Cibinong, Bojonggede, hingga Ciputat mengalami antrean panjang karena tiang fiber belum masuk atau slot kotak ODP sudah penuh.',
        ],
      },
      {
        heading: 'Alternatif Praktis Tanpa Menunggu Tiang',
        paragraphs: [
          'XL SATU FWA memanfaatkan sinyal nirkabel sehingga tidak bergantung pada ketersediaan port kabel di depan rumah. Cukup cek kekuatan sinyal di titik rumah kamu lewat WhatsApp sebelum daftar.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-murah-unlimited-jabodetabek',
    title: 'Tips Memilih WiFi Murah Unlimited di Jabodetabek (Termasuk PPN)',
    metaTitle: 'WiFi Murah Unlimited Jabodetabek (Harga Termasuk PPN)',
    metaDescription:
      'Cara membandingkan harga WiFi rumah agar tidak kaget tagihan PPN & biaya pasang. Cek harga final XL SATU FWA mulai setara Rp180rb-an/bulan.',
    category: 'Dasar',
    readTime: '3 menit baca',
    excerpt:
      'Banyak iklan WiFi terlihat murah karena belum termasuk PPN 11% dan biaya instalasi. Ini cara menghitung biaya aslinya.',
    sections: [
      {
        heading: 'Waspadai Harga yang Belum Termasuk PPN',
        paragraphs: [
          'Saat membandingkan promo internet rumah, pastikan apakah harga yang ditampilkan sudah termasuk PPN 11%, sewa modem, dan biaya pemasangan awal.',
        ],
      },
      {
        heading: 'Transparansi Harga XL SATU FWA',
        paragraphs: [
          'Seluruh paket XL SATU FWA di halaman ini sudah menampilkan harga akhir yang jelas:',
        ],
        bullets: [
          '50 Mbps · Bayar 3, Dapat 4 Bulan: Rp721.500 (setara Rp180.375/bln, sudah PPN).',
          '100 Mbps · Bulanan: Rp243.090/bulan (sudah PPN & gratis pasang).',
          '100 Mbps · Bayar 3, Dapat 4 Bulan: Rp876.900 (setara Rp219.225/bln, sudah PPN).',
        ],
      },
    ],
  },
  {
    slug: 'xl-satu-fwa-untuk-ruko-umkm',
    title: 'XL SATU FWA untuk Ruko, Kafe Kecil & UMKM',
    metaTitle: 'XL SATU FWA untuk Ruko, Toko Online & UMKM Jabodetabek',
    metaDescription:
      'Butuh WiFi stabil untuk kasir online, CCTV toko, dan live jualan di ruko tanpa ribet instalasi kabel? Cek paket XL SATU FWA 100 Mbps.',
    category: 'Bisnis',
    readTime: '3 menit baca',
    excerpt:
      'Cocok untuk operasional harian toko, klinik kecil, barbershop, hingga studio live commerce di Jabodetabek.',
    sections: [
      {
        heading: 'Kebutuhan Internet Usaha Kecil',
        paragraphs: [
          'Usaha kecil umumnya membutuhkan koneksi yang selalu aktif untuk mesin kasir (POS), QRIS/EDC, kamera CCTV online, admin marketplace, hingga live streaming penjualan.',
        ],
      },
      {
        heading: 'Kenapa Cocok untuk Tempat Usaha Sewaan',
        paragraphs: [
          'Karena banyak ruko atau kios berstatus sewa, instalasi tanpa bor tembok dan tanpa tarik kabel luar membuat proses pindah atau buka cabang jauh lebih ringkas.',
        ],
        bullets: [
          'Tersedia kecepatan 100 Mbps unlimited untuk banyak perangkat sekaligus.',
          'Sudah termasuk sewa modem WiFi 5G dan gratis pemasangan.',
          'Cek kualitas sinyal terlebih dahulu di lokasi ruko sebelum aktivasi.',
        ],
      },
    ],
  },
  {
    slug: 'posisi-modem-fwa-sinyal-maksimal',
    title: 'Cara Menempatkan Modem WiFi FWA 5G Agar Sinyal Maksimal',
    metaTitle: 'Tips Posisi Modem WiFi FWA 5G Agar Sinyal Stabil & Kencang',
    metaDescription:
      'Panduan sederhana meletakkan perangkat WiFi wireless FWA di dalam rumah agar tangkapan sinyal 5G dan jangkauan WiFi lebih optimal.',
    category: 'Tips',
    readTime: '2 menit baca',
    excerpt:
      'Letak modem sangat memengaruhi kecepatan internet wireless. Ikuti beberapa tips praktis ini setelah perangkat terpasang.',
    sections: [
      {
        heading: 'Prinsip Dasar Posisi Perangkat',
        paragraphs: [
          'Modem FWA bekerja menangkap sinyal dari luar ruangan lalu menyebarkannya via WiFi ke seluruh HP dan laptop di rumah.',
        ],
        bullets: [
          'Letakkan dekat jendela atau dinding luar yang tidak terhalang lemari besi.',
          'Posisikan sedikit tinggi (misal di atas meja atau rak, bukan di lantai).',
          'Jauhkan dari sumber gangguan elektronik seperti microwave atau sudut ruangan tertutup rapat.',
          'Untuk rumah 2 lantai, pilih area tangga tengah agar jangkauan WiFi lebih merata.',
        ],
      },
    ],
  },
  {
    slug: 'cara-pembayaran-xl-satu-fwa',
    title: 'Alur Pembayaran Awal & Aktivasi XL SATU FWA',
    metaTitle: 'Alur Pembayaran & Aktivasi XL SATU FWA (Aman & Transparan)',
    metaDescription:
      'Pahami sistem pembayaran di awal sebelum pemasangan XL SATU FWA agar proses aktivasi berjalan cepat, aman, dan tanpa biaya tersembunyi.',
    category: 'Panduan',
    readTime: '2 menit baca',
    excerpt:
      'Transparan sejak awal: cek sinyal dulu sampai aman, terima rincian biaya resmi, baru lanjut pembayaran dan aktivasi.',
    sections: [
      {
        heading: 'Urutan Pembayaran yang Aman',
        paragraphs: [
          'Untuk menjaga kenyamanan pelanggan, kamu tidak perlu membayar apa pun saat proses pengecekan sinyal di alamat.',
        ],
        bullets: [
          'Cek jaringan dilakukan gratis lewat WhatsApp.',
          'Rincian biaya (sudah termasuk PPN) dikirimkan sesuai paket yang kamu pilih.',
          'Pembayaran dilakukan di awal baru proses pemasangan dan aktivasi dijalankan.',
          'Seluruh perangkat modem WiFi sudah termasuk dalam layanan (status sewa alat).',
        ],
      },
    ],
  },
  {
    slug: 'wifi-xl-satu-fwa-untuk-gaming',
    title: 'Apakah XL SATU FWA 100 Mbps Cocok untuk Game Online?',
    metaTitle: 'XL SATU FWA 100 Mbps untuk Game Online: Cek Kecocokannya',
    metaDescription:
      'Ulasan praktis penggunaan WiFi XL SATU FWA 5G untuk main game online, update game besar, dan streaming di rumah.',
    category: 'Tips',
    readTime: '3 menit baca',
    excerpt:
      'Bagi yang hobi main game di HP, PC, atau konsol, ini hal penting yang perlu dicek sebelum memilih WiFi wireless.',
    sections: [
      {
        heading: 'Kelebihan Kecepatan Tinggi untuk Gaming',
        paragraphs: [
          'Unduhan update game dan streaming layar jadi jauh lebih cepat dengan pilihan 100 Mbps unlimited tanpa batas kuota harian.',
        ],
        bullets: [
          'Cocok untuk game mobile dan kasual di rumah.',
          'Update game besar tidak menghabiskan kuota ponsel.',
          'Untuk ping paling stabil, gunakan kabel LAN dari modem ke PC atau konsol jika memungkinkan.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-tanpa-kabel-rumah-kontrakan',
    title: 'Solusi WiFi Rumah Kontrakan Tanpa Takut Pindah Alamat',
    metaTitle: 'WiFi Tanpa Tarik Kabel untuk Rumah Kontrakan Jabodetabek',
    metaDescription:
      'Tinggal di kontrakan tapi butuh internet rumah cepat dan unlimited? Simak kenapa XL SATU FWA tanpa bor tembok lebih praktis.',
    category: 'Panduan',
    readTime: '2 menit baca',
    excerpt:
      'Tidak perlu khawatir meninggalkan instalasi kabel atau merusak tembok kontrakan saat masa sewa selesai.',
    sections: [
      {
        heading: 'Lebih Aman untuk Aturan Rumah Kontrakan',
        paragraphs: [
          'Banyak pemilik kontrakan tidak mengizinkan pengeboran dinding untuk kabel fiber. XL SATU FWA bekerja dengan sinyal nirkabel 5G sehingga instalasi tetap rapi tanpa merusak bangunan.',
        ],
      },
    ],
  },
  {
    slug: 'perbandingan-wifi-fwa-vs-modem-portable',
    title: 'XL SATU FWA vs Modem WiFi Portable (MiFi): Mana Lebih Stabil?',
    metaTitle: 'XL SATU FWA vs MiFi Portable: Perbandingan untuk Rumah',
    metaDescription:
      'Bingung pilih modem portable (MiFi) atau XL SATU FWA untuk internet rumah? Bandingkan kestabilan, kuota, dan jumlah perangkat.',
    category: 'Perbandingan',
    readTime: '3 menit baca',
    excerpt:
      'MiFi cocok untuk dibawa bepergian, sedangkan FWA dirancang khusus untuk kebutuhan internet rumah yang menyala seharian.',
    sections: [
      {
        heading: 'Perbedaan Fungsi Utama',
        paragraphs: [
          'Modem portable (MiFi) biasanya dibatasi baterai dan kuota bulanan yang cepat habis bila dipakai streaming bersama. Sebaliknya, XL SATU FWA dicolok listrik sehingga bisa aktif 24 jam penuh dengan internet unlimited.',
        ],
        bullets: [
          'FWA: internet unlimited, jangkauan WiFi lebih luas di rumah, mendukung lebih banyak perangkat.',
          'MiFi: lebih cocok sebagai internet cadangan saat bepergian di luar rumah.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-rumah-unlimited-tanpa-fup',
    title: 'Tips Memilih WiFi Unlimited untuk Streaming 4K & Smart TV',
    metaTitle: 'WiFi Unlimited untuk Streaming 4K & Smart TV di Rumah',
    metaDescription:
      'Kebutuhan kecepatan ideal untuk menonton Netflix, Vidio, YouTube 4K, dan CATCHPLAY+ di Smart TV rumah tanpa buffering.',
    category: 'Tips',
    readTime: '2 menit baca',
    excerpt:
      'Agar tontonan keluarga tetap lancar meski beberapa HP aktif bersamaan, pilih paket dengan kecepatan yang lega.',
    sections: [
      {
        heading: 'Rekomendasi Kecepatan untuk Smart TV',
        paragraphs: [
          'Satu tayangan 4K umumnya membutuhkan koneksi yang stabil sekitar 25 Mbps. Dengan XL SATU FWA 100 Mbps, Smart TV bisa berjalan lancar sambil anggota keluarga lain browsing dan meeting online.',
        ],
      },
    ],
  },
  {
    slug: 'cara-cek-kecepatan-wifi-fwa',
    title: 'Cara Cek Kecepatan Internet & Stabilitas WiFi XL SATU FWA',
    metaTitle: 'Cara Cek Kecepatan WiFi XL SATU FWA yang Akurat',
    metaDescription:
      'Langkah sederhana menguji kecepatan download, upload, dan ping WiFi di rumah agar hasil pengukuran lebih akurat.',
    category: 'Panduan',
    readTime: '2 menit baca',
    excerpt:
      'Pastikan pengujian dilakukan dekat dengan modem dan tanpa unduhan berat di perangkat lain agar hasilnya akurat.',
    sections: [
      {
        heading: 'Langkah Pengujian yang Tepat',
        paragraphs: ['Ikuti 3 hal sederhana ini saat mengecek kecepatan WiFi:'],
        bullets: [
          'Dekatkan perangkat ke modem WiFi saat melakukan speed test.',
          'Matikan sementara aplikasi yang sedang mengunduh file besar atau update otomatis.',
          'Ulangi tes di jam pagi dan malam untuk melihat konsistensi jaringan.',
        ],
      },
    ],
  },
  {
    slug: 'wifi-untuk-cctv-rumah-dan-toko',
    title: 'Kebutuhan WiFi untuk Kamera CCTV Rumah & Toko Online',
    metaTitle: 'WiFi Unlimited untuk CCTV Rumah & Toko Online Jabodetabek',
    metaDescription:
      'Pastikan kamera CCTV WiFi di rumah atau ruko selalu online 24 jam dengan koneksi unlimited XL SATU FWA tanpa tarik kabel fiber.',
    category: 'Bisnis',
    readTime: '2 menit baca',
    excerpt:
      'Kamera CCTV aktif terus-menerus membutuhkan internet tanpa batas kuota agar rekaman tetap dapat dipantau kapan saja.',
    sections: [
      {
        heading: 'Kenapa CCTV Butuh Internet Unlimited?',
        paragraphs: [
          'Memantau CCTV dari jarak jauh secara berkala akan menyedot kuota cukup besar bila mengandalkan paket data biasa. Dengan XL SATU FWA yang dicolok listrik dan unlimited, CCTV rumah maupun toko tetap terpantau sepanjang hari.',
        ],
      },
    ],
  },
  {
    slug: 'promo-xl-satu-fwa-terbaru-jabodetabek',
    title: 'Ringkasan Promo XL SATU FWA Terbaru Area Jabodetabek',
    metaTitle: 'Promo XL SATU FWA Terbaru Jabodetabek (Termasuk PPN)',
    metaDescription:
      'Daftar lengkap promo XL SATU FWA terbaru: 100 Mbps Bulanan Rp243.090, promo Bayar 3 Dapat 4 Bulan (gratis 1 bulan), dan bonus Vidio Lite & CATCHPLAY+.',
    category: 'Promo',
    readTime: '2 menit baca',
    excerpt:
      'Rangkuman cepat seluruh promo aktif XL SATU FWA di wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi.',
    sections: [
      {
        heading: 'Daftar Harga Promo Aktif (Sudah Termasuk PPN)',
        paragraphs: ['Semua paket sudah termasuk sewa modem WiFi 5G dan gratis biaya pemasangan:'],
        bullets: [
          '50 Mbps · Bayar 3, Dapat 4 Bulan: Rp721.500 (setara Rp180.375/bulan — gratis 1 bulan).',
          '100 Mbps · Bulanan: Rp243.090/bulan.',
          '100 Mbps · Bayar 3, Dapat 4 Bulan: Rp876.900 (setara Rp219.225/bulan — gratis 1 bulan).',
          'Bonus nonton 3 bulan Vidio Lite & CATCHPLAY+ selama periode promo.',
        ],
      },
    ],
  },
  {
    slug: 'xl-home-fiber-vs-xl-satu-fwa',
    title: 'XL Home Fiber (FTTH) vs XL SATU FWA: Mana Lebih Cocok?',
    metaTitle: 'XL Home Fiber (FTTH) vs XL SATU FWA: Bandingkan Sebelum Pasang',
    metaDescription:
      'Bandingkan XL Home Fiber (kabel fiber optic 250–500 Mbps mulai Rp254.190) dengan XL SATU FWA (wireless tanpa kabel 50–100 Mbps) agar tidak salah pilih.',
    category: 'Perbandingan',
    readTime: '3 menit baca',
    excerpt:
      'Bingung pilih jalur kabel fiber FTTH atau wireless FWA? Simak perbedaan kecepatan, harga, dan kecocokan lokasinya di sini.',
    sections: [
      {
        heading: 'Perbedaan Utama Teknologi',
        paragraphs: [
          'XL Home Fiber (FTTH / Fiber to the Home) mengalirkan internet lewat kabel serat optik langsung ke dalam rumah, sedangkan XL SATU FWA (Fixed Wireless Access) menangkap sinyal nirkabel 4G/5G tanpa tarik kabel.',
        ],
        bullets: [
          'XL Home Fiber (FTTH): 250 Mbps (Rp254.190), 300 Mbps (Rp265.290), 400 Mbps (Rp331.890), 500 Mbps (Rp442.890) · Gratis biaya instalasi.',
          'XL SATU FWA: 50 Mbps & 100 Mbps · Tanpa tarik kabel & tanpa bor tembok.',
        ],
      },
      {
        heading: 'Kapan Pilih Fiber (FTTH), Kapan Pilih FWA?',
        paragraphs: [
          'Pilih XL Home Fiber jika alamat rumah kamu sudah dilewati jaringan kabel fiber XL dan kamu butuh kecepatan tinggi (250–500 Mbps), ping rendah untuk gaming, serta kestabilan maksimal.',
          'Pilih XL SATU FWA jika tinggal di kos, apartemen, kontrakan, atau perumahan baru yang belum dilewati kabel fiber XL maupun port ODP sedang penuh.',
        ],
      },
    ],
  },
  {
    slug: 'paket-xl-home-fiber-ftth-jabodetabek',
    title: 'Daftar Harga Paket XL Home Fiber (FTTH) Terbaru Jabodetabek',
    metaTitle: 'Harga Paket XL Home Fiber (FTTH) Jabodetabek 250–500 Mbps',
    metaDescription:
      'Info lengkap harga paket XL Home Fiber (FTTH) Jabodetabek: 250 Mbps Rp254.190, 300 Mbps Rp265.290, 400 Mbps Rp331.890, 500 Mbps Rp442.890. Gratis instalasi.',
    category: 'Promo',
    readTime: '2 menit baca',
    excerpt:
      'Ringkasan 4 pilihan kecepatan XL Home Fiber (FTTH) dengan koneksi stabil, internet tanpa batas, dan gratis biaya instalasi.',
    sections: [
      {
        heading: 'Pilihan Kecepatan & Harga per Bulan',
        paragraphs: [
          'Seluruh paket XL Home Fiber (FTTH) di Jabodetabek sudah gratis biaya instalasi selama periode promo:',
        ],
        bullets: [
          '250 Mbps: Rp254.190/bulan — ideal untuk rumah keluarga, WFH, dan streaming 4K.',
          '300 Mbps: Rp265.290/bulan — opsi paling hemat (selisih hanya Rp11.100 dari 250 Mbps).',
          '400 Mbps: Rp331.890/bulan — pas untuk rumah 2 lantai, CCTV, dan upload file besar.',
          '500 Mbps: Rp442.890/bulan — cocok untuk kantor kecil, studio konten, dan live streaming.',
        ],
      },
    ],
  },
  {
    slug: 'cara-cek-coverage-xl-home-fiber',
    title: 'Cara Cek Coverage & Daftar XL Home Fiber (FTTH) di Jabodetabek',
    metaTitle: 'Cara Cek Coverage XL Home Fiber (FTTH) Jabodetabek via WA',
    metaDescription:
      'Panduan cepat mengecek ketersediaan jalur kabel fiber (ODP) XL Home Fiber di alamat rumah Jakarta, Bogor, Depok, Tangerang, dan Bekasi.',
    category: 'Panduan',
    readTime: '2 menit baca',
    excerpt:
      'Langkah mudah memastikan rumah kamu sudah dilewati jaringan fiber optik XL Home sebelum menjadwalkan instalasi teknisi.',
    sections: [
      {
        heading: 'Langkah Cek Coverage Gratis',
        paragraphs: [
          'Karena layanan FTTH memerlukan ketersediaan jalur kabel fiber dan port ODP terdekat, pengecekan dilakukan langsung berdasarkan titik alamat:',
        ],
        bullets: [
          '1. Kirim alamat lengkap atau share location rumah lewat WhatsApp.',
          '2. Tim kami cek apakah titik rumah kamu sudah masuk jangkauan XL Home Fiber.',
          '3. Jika tersedia, pilih paket 250 / 300 / 400 / 500 Mbps lalu lanjutkan jadwal teknisi (gratis biaya instalasi).',
          '4. Jika belum tercover fiber, kamu tetap bisa menggunakan alternatif XL SATU FWA tanpa tarik kabel.',
        ],
      },
    ],
  },
  {
    slug: 'pasang-wifi-terdekat-jabodetabek',
    title: 'Pasang WiFi Terdekat di Jabodetabek: Cek Jaringan & Daftar Online',
    metaTitle: 'Pasang WiFi Terdekat di Jabodetabek | FWA & Fiber Gratis Cek',
    metaDescription:
      'Cara pasang WiFi terdekat di Jakarta, Bogor, Depok, Tangerang, dan Bekasi tanpa ke kantor. Bandingkan XL SATU FWA (mulai setara Rp180.375/bln) dan XL Home Fiber (250–500 Mbps).',
    category: 'Panduan',
    readTime: '3 menit baca',
    excerpt:
      'Panduan ringkas cara menemukan dan memasang WiFi rumah terdekat di Jabodetabek cukup dengan kirim share location lewat WhatsApp.',
    sections: [
      {
        heading: 'Cara Tercepat Pasang WiFi Terdekat Tanpa Ke Kantor',
        paragraphs: [
          'Mencari layanan pasang WiFi terdekat di Jabodetabek kini tidak lagi mengharuskan kamu datang ke galeri atau kantor cabang. Seluruh proses pengecekan jaringan, perbandingan paket, hingga penjadwalan teknisi dapat dilakukan lewat WhatsApp.',
          'Cukup kirimkan alamat lengkap atau share location Google Maps ke Mas Dewa (0877-4764-3009, layanan setiap hari 08.00–21.00 WIB). Pengecekan jaringan bersifat gratis tanpa kewajiban daftar.',
        ],
      },
      {
        heading: 'Pilihan Paket WiFi XL di Jabodetabek (Termasuk PPN & Gratis Pasang)',
        paragraphs: [
          'Setelah titik alamat dicek, kamu bisa memilih salah satu dari dua teknologi sesuai kondisi rumah atau tempat usaha:',
        ],
        bullets: [
          'XL SATU FWA 50 Mbps (Bayar 3, Dapat 4 Bulan): total Rp721.500 untuk 4 bulan (setara Rp180.375/bln) — tanpa tarik kabel.',
          'XL SATU FWA 100 Mbps (Bulanan): Rp243.090/bln — unlimited, termasuk sewa modem WiFi 5G.',
          'XL SATU FWA 100 Mbps (Bayar 3, Dapat 4 Bulan): total Rp876.900 untuk 4 bulan (setara Rp219.225/bln).',
          'XL Home Fiber (FTTH) 250 Mbps: Rp254.190/bln — kabel fiber optic langsung ke rumah, gratis instalasi.',
          'XL Home Fiber (FTTH) 300 Mbps: Rp265.290/bln — opsi paling hemat untuk banyak perangkat.',
          'XL Home Fiber (FTTH) 400 Mbps: Rp331.890/bln & 500 Mbps: Rp442.890/bln — ideal untuk rumah bertingkat, CCTV, atau kantor kecil.',
        ],
      },
      {
        heading: 'Wilayah Layanan Jabodetabek',
        paragraphs: [
          'Pengecekan jaringan tersedia untuk seluruh wilayah utama Jabodetabek:',
        ],
        bullets: [
          'DKI Jakarta: Jakarta Selatan (10 kecamatan), Jakarta Barat, Jakarta Timur, Jakarta Pusat, dan Jakarta Utara.',
          'Bogor: 6 kecamatan Kota Bogor dan 40 kecamatan Kabupaten Bogor (termasuk Cibinong, Bojonggede, Cileungsi, Gunung Putri, Sentul, Ciawi, Dramaga, dan Cisarua).',
          'Kota Depok: seluruh 11 kecamatan (Beji, Pancoran Mas, Sukmajaya, Cimanggis, Cinere, Tapos, Sawangan, dan lainnya).',
          'Tangerang & Tangerang Selatan: BSD Serpong, Bintaro, Pamulang, Ciputat, Karawaci, Cikupa, hingga PIK 2.',
          'Kota & Kabupaten Bekasi: Bekasi Barat/Timur/Utara/Selatan, Jatiasih, Pondok Gede, Rawalumbu, Summarecon Bekasi, Grand Wisata, Cikarang, hingga Tambun–Cibitung.',
        ],
      },
      {
        heading: 'Mana yang Lebih Cepat Dipasang: FWA atau Kabel Fiber?',
        paragraphs: [
          'Bila rumahmu berada di kos, apartemen, kontrakan, ruko sewa, atau perumahan baru yang slot tiang fibernya penuh, XL SATU FWA biasanya lebih cepat aktif karena tidak perlu menarik kabel luar atau mengebor tembok.',
          'Sebaliknya, bila alamatmu sudah dilewati jalur kabel fiber (ODP) XL Home dan kamu membutuhkan kecepatan 250–500 Mbps dengan latensi rendah, XL Home Fiber (FTTH) menjadi pilihan utama.',
        ],
      },
    ],
  },
];
