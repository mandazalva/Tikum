/**
 * js/data.js
 * Dataset 21 Coffee Shop Populer lintas kawasan Kota Pekanbaru & Rumbai
 * (Rumbai, Gobah, Panam, Sukajadi, Senapelan, Tenayan Raya, Marpoyan Damai, Sudirman / Arengka)
 * untuk aplikasi web "Tikum (Titik Kumpul)".
 *
 * KETERANGAN:
 * - Nama tempat dan kawasan jalan merupakan lokasi nyata di Pekanbaru.
 * - Skor kriteria (1–5), rating, dan kutipan ulasan merupakan data simulasi ilustratif
 *   untuk demo aplikasi & perhitungan Aljabar Matriks.
 */

window.TIKUM_REFERENCE_POINTS = [
  { id: "pcr", nama: "Kampus PCR (Rumbai)", alamat: "Jl. Umban Sari No. 1, Rumbai", lat: 0.5711, lng: 101.4253 },
  { id: "unri", nama: "Kampus UNRI (Panam)", alamat: "Jl. HR. Soebrantas KM 12.5, Panam", lat: 0.4783, lng: 101.3812 },
  { id: "gobah", nama: "Kawasan Gobah", alamat: "Jl. Hang Jebat, Sail, Pekanbaru", lat: 0.5180, lng: 101.4580 },
  { id: "sudirman", nama: "Pusat Kota / Sudirman", alamat: "Jl. Jend. Sudirman, Pekanbaru", lat: 0.5105, lng: 101.4478 },
  { id: "sukajadi", nama: "Kawasan Sukajadi", alamat: "Jl. Rajawali / Melur, Sukajadi", lat: 0.5150, lng: 101.4340 },
  { id: "senapelan", nama: "Kawasan Senapelan", alamat: "Jl. Ir. H. Juanda, Senapelan", lat: 0.5335, lng: 101.4420 },
  { id: "tenayan", nama: "Kawasan Tenayan Raya", alamat: "Jl. Bukit Barisan, Tenayan Raya", lat: 0.4930, lng: 101.4945 }
];

window.TIKUM_LANDMARK_PCR = window.TIKUM_REFERENCE_POINTS[0];

window.TIKUM_REGIONS = [
  "Semua",
  "Rumbai",
  "Gobah",
  "Panam",
  "Sukajadi",
  "Senapelan",
  "Tenayan Raya",
  "Marpoyan Damai",
  "Sudirman / Arengka"
];

window.TIKUM_CRITERIA = [
  { key: "harga_terjangkau", label: "Harga Bersahabat", badge: "Harga Bersahabat", shortLabel: "Harga" },
  { key: "wifi_kencang", label: "Koneksi Wi-Fi", badge: "Wi-Fi Cepat", shortLabel: "Wi-Fi" },
  { key: "colokan_banyak", label: "Ketersediaan Stopkontak", badge: "Stopkontak Memadai", shortLabel: "Stopkontak" },
  { key: "buka_malam", label: "Jam Operasional Malam", badge: "Buka Malam", shortLabel: "Jam Malam" },
  { key: "suasana_tenang", label: "Ketenangan Ruang", badge: "Ruang Kondusif", shortLabel: "Kondusif" },
  { key: "dekat_pcr", label: "Akses dari Kampus PCR", badge: "Dekat PCR", shortLabel: "Akses PCR" },
  { key: "estetik_nongkrong", label: "Kenyamanan & Interior", badge: "Area Luas & Nyaman", shortLabel: "Kenyamanan" }
];

// Kurasi foto suasana coffee shop Unsplash (ringan w=600&q=70)
const IMG_COZY = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=70";
const IMG_WORKSPACE = "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=70";
const IMG_OUTDOOR = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=70";
const IMG_GARDEN = "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=70";
const IMG_WARM = "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=70";
const IMG_LATTE = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=70";
const IMG_MINIMAL = "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=70";
const IMG_NIGHT = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=70";
const IMG_GROUP = "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=600&q=70";
const IMG_BAR = "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=70";
const IMG_CLASSIC = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=70";
const IMG_PATIO = "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=70";
const IMG_LAKE_CAFE = "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?auto=format&fit=crop&w=600&q=70";
const IMG_RIVER_DECK = "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=600&q=70";
const IMG_KOPITIAM = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=70";

window.TIKUM_CAFES = [
  {
    id: 1,
    nama_kafe: "Tanakala Coffee",
    kawasan: "Marpoyan Damai",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Cempedak, Marpoyan",
    alamat_singkat: "Jl. Cempedak No. 16, Wonorejo, Pekanbaru",
    kategori_utama: "24 Jam • WFC & Nongkrong",
    jam_buka: "Buka 24 Jam",
    rating: 4.8,
    lat: 0.5028,
    lng: 101.4468,
    cover_img: IMG_COZY,
    gallery: [IMG_COZY, IMG_WORKSPACE, IMG_LATTE],
    maps_query: "Tanakala Coffee Jl Cempedak Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 4, buka_malam: 5, suasana_tenang: 4, dekat_pcr: 2, estetik_nongkrong: 5,
    unggul_karena: "Buka 24 jam penuh dengan meja nyaman dan Wi-Fi kencang untuk nugas atau nongkrong sampai larut.",
    catatan: "Salah satu coffee shop paling populer di Pekanbaru yang beroperasi 24 jam dengan ruang nyaman serta pilihan kopi dan makanan lengkap.",
    ulasan: [
      { nama: "Nadia R.", nilai: 5, teks: "Tempat favorit kalau butuh nugas sampai malam, Wi-Fi stabil dan pilihan kopinya enak semua." },
      { nama: "Fajar M.", nilai: 5, teks: "Area indoor dan outdoor sama-sama nyaman, ramai tapi tetap asik buat kerja kelompok." }
    ]
  },
  {
    id: 2,
    nama_kafe: "Lacof Coffee",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Danau Unilak, Umban Sari",
    alamat_singkat: "Jl. Datuk Raja Ali Haji (Tepi Danau Unilak), Umban Sari, Rumbai",
    kategori_utama: "Coffee Shop Tepi Danau • Dekat PCR",
    jam_buka: "08.00 – 21.00 WIB",
    rating: 4.7,
    lat: 0.5762,
    lng: 101.4258,
    cover_img: IMG_LAKE_CAFE,
    gallery: [IMG_LAKE_CAFE, IMG_RIVER_DECK, IMG_OUTDOOR],
    maps_query: "Lacof Coffee Unilak Rumbai Pekanbaru",
    harga_terjangkau: 5, wifi_kencang: 4, colokan_banyak: 3, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 5, estetik_nongkrong: 5,
    unggul_karena: "Pemandangan langsung ke tepi Danau Unilak dengan suasana adem, ramah kantong, dan dekat sekali dari Kampus PCR.",
    catatan: "Terletak sangat dekat dari PCR di tepi Danau Unilak dengan suasana santai, kopi kekinian, dan pemandangan sore favorit mahasiswa Rumbai.",
    ulasan: [
      { nama: "Rani P.", nilai: 5, teks: "Sore-sore ngopi sambil lihat danau bikin pikiran adem banget habis kelas di kampus." },
      { nama: "Dimas A.", nilai: 4, teks: "Harga ramah anak kos, tempatnya pas buat santai bareng teman atau baca materi ringan." }
    ]
  },
  {
    id: 3,
    nama_kafe: "Decaf Coffee",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Yos Sudarso, Rumbai",
    alamat_singkat: "Kawasan Jl. Yos Sudarso, Rumbai",
    kategori_utama: "WFC & Diskusi Kelompok",
    jam_buka: "09.00 – 23.00 WIB",
    rating: 4.8,
    lat: 0.5582,
    lng: 101.4342,
    cover_img: IMG_WORKSPACE,
    gallery: [IMG_WORKSPACE, IMG_BAR, IMG_LATTE],
    maps_query: "Decaf Coffee Rumbai Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 5, estetik_nongkrong: 4,
    unggul_karena: "Banyak mahasiswa belajar bareng di sini karena meja luas, stopkontak di hampir tiap sudut, dan Wi-Fi sangat stabil.",
    catatan: "Ruang duduk luas dan kondusif dekat kampus PCR, menjadi rujukan utama mahasiswa untuk mengerjakan tugas, WFC, maupun diskusi tim.",
    ulasan: [
      { nama: "Tasya K.", nilai: 5, teks: "Hampir tiap minggu nugas di sini bareng satu kelompok, colokan aman dan suasananya kondusif." },
      { nama: "Bima S.", nilai: 5, teks: "Paling rekomen di Rumbai kalau bawa laptop lama-lama, adem dan nggak bising." }
    ]
  },
  {
    id: 4,
    nama_kafe: "Kedai Terang Bintang",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Limbungan Baru, Rumbai",
    alamat_singkat: "Jl. Embun Pagi IV No. 4, Limbungan Baru, Rumbai",
    kategori_utama: "Populer Rumbai • Ramah Mahasiswa",
    jam_buka: "08.00 – 22.00 WIB",
    rating: 4.8,
    lat: 0.5564,
    lng: 101.4385,
    cover_img: IMG_KOPITIAM,
    gallery: [IMG_KOPITIAM, IMG_WARM, IMG_LATTE],
    maps_query: "Kedai Terang Bintang Rumbai Pekanbaru",
    harga_terjangkau: 5, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 4, suasana_tenang: 4, dekat_pcr: 4, estetik_nongkrong: 4,
    unggul_karena: "Pilihan favorit warga dan mahasiswa Rumbai karena harga sangat bersahabat dengan suasana hangat.",
    catatan: "Tempat ngopi dan berkumpul populer di kawasan Limbungan Baru Rumbai dengan suasana hangat serta harga menu yang ramah di kantong.",
    ulasan: [
      { nama: "Salsa N.", nilai: 5, teks: "Menu minumannya enak dan murah, cocok buat nongkrong rutin bareng teman kampus." },
      { nama: "Arif H.", nilai: 5, teks: "Pelayanan ramah dan tempatnya nyaman buat diskusi santai sore hari." }
    ]
  },
  {
    id: 5,
    nama_kafe: "Gadoca Coffee x Masrum Yangti",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Umban Sari, Rumbai",
    alamat_singkat: "Kawasan Jl. Umban Sari (Dekat PCR), Rumbai",
    kategori_utama: "Dekat PCR • Nongkrong & Makan",
    jam_buka: "10.00 – 23.30 WIB",
    rating: 4.9,
    lat: 0.5688,
    lng: 101.4272,
    cover_img: IMG_GROUP,
    gallery: [IMG_GROUP, IMG_COZY, IMG_WARM],
    maps_query: "Gadoca Coffee x Masrum Yangti Rumbai Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 5, suasana_tenang: 3, dekat_pcr: 5, estetik_nongkrong: 4,
    unggul_karena: "Paling dekat dari gerbang Kampus PCR dan buka sampai malam, cocok untuk kumpul bareng habis kelas.",
    catatan: "Berada sangat dekat dari kampus PCR di kawasan Umban Sari, populer di kalangan mahasiswa untuk berkumpul sore hingga malam hari.",
    ulasan: [
      { nama: "Yoga D.", nilai: 5, teks: "Jalan sebentar dari PCR sudah sampai, enak banget buat makan sekaligus ngopi malam." },
      { nama: "Putri L.", nilai: 5, teks: "Makanannya mantap dan tempatnya asik buat rame-rame bareng anak organisasi." }
    ]
  },
  {
    id: 6,
    nama_kafe: "Monocsky",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Jl. Pramuka, Rumbai",
    alamat_singkat: "Jl. Pramuka, Rumbai, Pekanbaru",
    kategori_utama: "Area Terbuka Luas • City View",
    jam_buka: "15.00 – 23.00 WIB",
    rating: 4.6,
    lat: 0.5695,
    lng: 101.4548,
    cover_img: IMG_OUTDOOR,
    gallery: [IMG_OUTDOOR, IMG_PATIO, IMG_GROUP],
    maps_query: "Monocsky Rumbai Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 4, colokan_banyak: 3, buka_malam: 5, suasana_tenang: 4, dekat_pcr: 5, estetik_nongkrong: 5,
    unggul_karena: "Area outdoor sangat luas dengan city view dari ketinggian, pas untuk menikmati sunset di Rumbai.",
    catatan: "Coffee shop populer di Rumbai dengan area terbuka yang sangat luas dan pemandangan lanskap kota dari ketinggian, ideal untuk sore hingga malam.",
    ulasan: [
      { nama: "Clara W.", nilai: 5, teks: "Pemandangan sorenya juara, tempatnya lega banget jadi nggak berasa sumpek." },
      { nama: "Kevin T.", nilai: 4, teks: "Cocok buat ajak teman-teman ngumpul malam sambil menikmati angin sejuk." }
    ]
  },
  {
    id: 7,
    nama_kafe: "Cafe Blura",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Khayangan, Rumbai",
    alamat_singkat: "Jl. Khayangan Gg. Gandasari, Rumbai",
    kategori_utama: "Indoor Modern & Taman Asri",
    jam_buka: "10.00 – 22.00 WIB",
    rating: 4.7,
    lat: 0.5628,
    lng: 101.4426,
    cover_img: IMG_GARDEN,
    gallery: [IMG_GARDEN, IMG_MINIMAL, IMG_COZY],
    maps_query: "Cafe Blura Khayangan Rumbai Pekanbaru",
    harga_terjangkau: 3, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 5, estetik_nongkrong: 5,
    unggul_karena: "Nuansa hijau pepohonan yang tenang dan bangunan modern ber-AC yang mendukung konsentrasi belajar.",
    catatan: "Mengusung arsitektur kaca modern dengan area halaman pepohonan yang sejuk dan luas, nyaman untuk belajar fokus maupun berkumpul.",
    ulasan: [
      { nama: "Dinda A.", nilai: 5, teks: "Suasananya sejuk dan estetik, enak banget buat kerja fokus di area indoor." },
      { nama: "Reza P.", nilai: 4, teks: "Jauh dari kebisingan jalan raya, parkiran juga luas." }
    ]
  },
  {
    id: 8,
    nama_kafe: "Papi Coffee",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Limbungan Baru, Rumbai",
    alamat_singkat: "Jl. Paus No. 1, Limbungan Baru, Rumbai",
    kategori_utama: "Ruang Nyaman & Kasual",
    jam_buka: "09.00 – 23.00 WIB",
    rating: 4.7,
    lat: 0.5535,
    lng: 101.4448,
    cover_img: IMG_WARM,
    gallery: [IMG_WARM, IMG_COZY, IMG_LATTE],
    maps_query: "Papi Coffee Jl Paus Rumbai Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 4, buka_malam: 4, suasana_tenang: 4, dekat_pcr: 4, estetik_nongkrong: 5,
    unggul_karena: "Konsep rumah estetik dengan sofa nyaman dan Wi-Fi kencang untuk santai ataupun nugas.",
    catatan: "Tempat populer di Rumbai dengan ruang indoor sofa ber-AC serta area halaman belakang yang lega untuk bekerja maupun bersantai.",
    ulasan: [
      { nama: "Gita M.", nilai: 5, teks: "Sofanya empuk dan vibes-nya homey banget, bikin betah berlama-lama." },
      { nama: "Ilham F.", nilai: 4, teks: "Kopi susunya enak, Wi-Fi juga ngebut buat upload tugas." }
    ]
  },
  {
    id: 9,
    nama_kafe: "Riversip Coffee",
    kawasan: "Rumbai",
    wilayah: "Rumbai",
    area: "Pesisir Sungai Siak, Rumbai",
    alamat_singkat: "Jl. Pesisir (Bawah Jembatan Siak IV), Rumbai",
    kategori_utama: "Tepi Sungai & Sore Santai",
    jam_buka: "14.00 – 23.00 WIB",
    rating: 4.6,
    lat: 0.5408,
    lng: 101.4492,
    cover_img: IMG_RIVER_DECK,
    gallery: [IMG_RIVER_DECK, IMG_LAKE_CAFE, IMG_OUTDOOR],
    maps_query: "Riversip Coffee Rumbai Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 3, colokan_banyak: 3, buka_malam: 4, suasana_tenang: 4, dekat_pcr: 4, estetik_nongkrong: 5,
    unggul_karena: "View langsung ke Sungai Siak dan Jembatan Siak IV yang ikonik untuk melepas penat.",
    catatan: "Menawarkan suasana terbuka di tepi Sungai Siak dengan latar Jembatan Siak IV yang ikonik, cocok untuk melepas penat sore hingga malam.",
    ulasan: [
      { nama: "Hafiz R.", nilai: 5, teks: "View Jembatan Siak IV waktu malam keren banget, angin sungainya adem." },
      { nama: "Mega W.", nilai: 4, teks: "Lebih cocok buat santai sore sambil ngobrol daripada buka laptop berat." }
    ]
  },
  {
    id: 10,
    nama_kafe: "Titik Kumpul Plata (TKP)",
    kawasan: "Gobah",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Hang Jebat, Gobah",
    alamat_singkat: "Jl. Hang Jebat, Sail (Kawasan Gobah), Pekanbaru",
    kategori_utama: "Area Super Luas & Ruang Rapat",
    jam_buka: "09.00 – 00.00 WIB",
    rating: 4.7,
    lat: 0.5186,
    lng: 101.4584,
    cover_img: IMG_PATIO,
    gallery: [IMG_PATIO, IMG_GROUP, IMG_WORKSPACE],
    maps_query: "Titik Kumpul Plata Hang Jebat Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 5, suasana_tenang: 3, dekat_pcr: 3, estetik_nongkrong: 4,
    unggul_karena: "Area indoor, outdoor, dan ruang meeting yang sangat lega di jantung kawasan Gobah.",
    catatan: "Populer di kawasan Gobah dengan kapasitas ruang indoor, outdoor, dan ruang meeting yang sangat lega serta mudah diakses dari Jembatan Siak.",
    ulasan: [
      { nama: "Rizki A.", nilai: 5, teks: "Parkirannya luas banget, pas buat kumpul satu kelas atau komunitas besar." },
      { nama: "Dewi S.", nilai: 4, teks: "Area smoking ber-AC-nya rapi dan nyaman." }
    ]
  },
  {
    id: 11,
    nama_kafe: "Pairing Coffee",
    kawasan: "Sudirman / Arengka",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Jend. Sudirman",
    alamat_singkat: "Jl. Jend. Sudirman No. 369, Pekanbaru",
    kategori_utama: "Fokus Kerja & Specialty Coffee",
    jam_buka: "08.00 – 22.00 WIB",
    rating: 4.9,
    lat: 0.5056,
    lng: 101.4530,
    cover_img: IMG_MINIMAL,
    gallery: [IMG_MINIMAL, IMG_WORKSPACE, IMG_BAR],
    maps_query: "Pairing Coffee Sudirman Pekanbaru",
    harga_terjangkau: 3, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 3, estetik_nongkrong: 5,
    unggul_karena: "Pencahayaan nyaman, tenang, dan sangat kondusif untuk WFC atau meeting profesional di pusat kota.",
    catatan: "Berlokasi strategis di jantung Jalan Sudirman dengan pencahayaan nyaman, tenang, serta fasilitas stopkontak dan Wi-Fi yang sangat mendukung WFC.",
    ulasan: [
      { nama: "Aulia N.", nilai: 5, teks: "Tempat WFC paling tenang di Sudirman, kopinya juga konsisten enak." },
      { nama: "Bagus P.", nilai: 5, teks: "Cocok buat kerja seharian atau ketemu klien, mejanya ergonomis." }
    ]
  },
  {
    id: 12,
    nama_kafe: "Laya Hub",
    kawasan: "Sukajadi",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Merak, Sukajadi",
    alamat_singkat: "Jl. Merak, Sukajadi, Pekanbaru",
    kategori_utama: "24 Jam • Space Komunal Luas",
    jam_buka: "Buka 24 Jam",
    rating: 4.8,
    lat: 0.5174,
    lng: 101.4368,
    cover_img: IMG_NIGHT,
    gallery: [IMG_NIGHT, IMG_WORKSPACE, IMG_GROUP],
    maps_query: "Laya Hub Sukajadi Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 5, suasana_tenang: 4, dekat_pcr: 2, estetik_nongkrong: 5,
    unggul_karena: "Buka 24 jam dengan pemisahan area fokus nugas dan area santai yang estetik.",
    catatan: "Coffee shop modern 24 jam berkapasitas luas dengan pemisahan area indoor untuk mengerjakan tugas dan area komunal untuk berkumpul.",
    ulasan: [
      { nama: "Edo F.", nilai: 5, teks: "Penyelamat pas kejar deadline tengah malam, Wi-Fi kencang dan colokan banyak." },
      { nama: "Laras T.", nilai: 5, teks: "Interiornya cakep dan luas, enak buat nugas maupun hangout." }
    ]
  },
  {
    id: 13,
    nama_kafe: "Lafera.Space",
    kawasan: "Panam",
    wilayah: "Pekanbaru Kota",
    area: "Bangau Sakti, Panam",
    alamat_singkat: "Jl. Bangau Sakti (Dekat Kampus UNRI), Panam",
    kategori_utama: "Hits Panam • Nugas & Nongkrong",
    jam_buka: "09.00 – 23.00 WIB",
    rating: 4.8,
    lat: 0.4754,
    lng: 101.3845,
    cover_img: IMG_BAR,
    gallery: [IMG_BAR, IMG_COZY, IMG_MINIMAL],
    maps_query: "Lafera Space Bangau Sakti Panam Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 4, suasana_tenang: 4, dekat_pcr: 1, estetik_nongkrong: 5,
    unggul_karena: "Jujukan utama mahasiswa Panam/UNRI untuk belajar bareng dan nongkrong dengan interior estetik.",
    catatan: "Coffee shop hits di kawasan mahasiswa Panam dengan area indoor & outdoor nyaman, fasilitas colokan lengkap, dan menu kekinian.",
    ulasan: [
      { nama: "Niken S.", nilai: 5, teks: "Anak UNRI wajib banget ke sini, colokan banyak dan vibes-nya modern." },
      { nama: "Galih R.", nilai: 5, teks: "Nyaman buat diskusi skripsi maupun ngopi santai." }
    ]
  },
  {
    id: 14,
    nama_kafe: "Norma Coffee",
    kawasan: "Panam",
    wilayah: "Pekanbaru Kota",
    area: "SM. Amin, Panam",
    alamat_singkat: "Jl. Muchtar Lutfi No. 69 (Akses SM. Amin), Panam",
    kategori_utama: "Cozy & Estetik Panam",
    jam_buka: "08.00 – 22.00 WIB",
    rating: 4.8,
    lat: 0.4832,
    lng: 101.4048,
    cover_img: IMG_LATTE,
    gallery: [IMG_LATTE, IMG_MINIMAL, IMG_GARDEN],
    maps_query: "Norma Coffee SM Amin Pekanbaru",
    harga_terjangkau: 3, wifi_kencang: 5, colokan_banyak: 4, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 1, estetik_nongkrong: 5,
    unggul_karena: "Desain bersih bergaya minimalis dengan pastry dan kopi susu yang digemari pengunjung.",
    catatan: "Dikenal dengan suasana tenang, bersih, dan interior hangat yang luas; sangat nyaman untuk WFC maupun pertemuan santai di jalur Panam.",
    ulasan: [
      { nama: "Vina K.", nilai: 5, teks: "Vibe-nya tenang dan estetik banget, matchanya juga enak." },
      { nama: "Rama Y.", nilai: 5, teks: "Salah satu tempat paling nyaman buat fokus laptopan di daerah Panam." }
    ]
  },
  {
    id: 15,
    nama_kafe: "Samara Coffee and Space",
    kawasan: "Panam",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Merpati, Panam",
    alamat_singkat: "Jl. Merpati (Area Kampus), Panam, Pekanbaru",
    kategori_utama: "Belajar Tenang & Parkir Luas",
    jam_buka: "09.00 – 23.00 WIB",
    rating: 4.7,
    lat: 0.4698,
    lng: 101.3910,
    cover_img: IMG_WORKSPACE,
    gallery: [IMG_WORKSPACE, IMG_OUTDOOR, IMG_WARM],
    maps_query: "Samara Coffee and Space Panam Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 1, estetik_nongkrong: 4,
    unggul_karena: "Meja kerja ergonomis, colokan di tiap meja, dan suasana tenang yang cocok untuk belajar.",
    catatan: "Mengusung konsep minimalis modern dengan fasilitas Wi-Fi gratis, colokan merata, serta area indoor dan outdoor sejuk dengan parkir luas.",
    ulasan: [
      { nama: "Fika A.", nilai: 5, teks: "Nggak pernah rebutan colokan di sini, suasananya juga adem buat ngerjain tugas." },
      { nama: "Andra W.", nilai: 4, teks: "Parkirannya lega dan harganya masih oke untuk mahasiswa." }
    ]
  },
  {
    id: 16,
    nama_kafe: "Teko Kopi Arengka",
    kawasan: "Sudirman / Arengka",
    wilayah: "Pekanbaru Kota",
    area: "Simpang Arengka",
    alamat_singkat: "Jl. Soekarno Hatta (Simpang Arengka), Pekanbaru",
    kategori_utama: "Kapasitas Luas & Ramah Budget",
    jam_buka: "10.00 – 00.00 WIB",
    rating: 4.6,
    lat: 0.4961,
    lng: 101.4188,
    cover_img: IMG_GROUP,
    gallery: [IMG_GROUP, IMG_KOPITIAM, IMG_PATIO],
    maps_query: "Teko Kopi Arengka Pekanbaru",
    harga_terjangkau: 5, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 5, suasana_tenang: 3, dekat_pcr: 2, estetik_nongkrong: 4,
    unggul_karena: "Kapasitas sangat besar dengan harga ramah kantong dan menu makanan nusantara lengkap.",
    catatan: "Salah satu tempat ngopi terpopuler di Pekanbaru dengan area sangat lega, ragam menu makanan lengkap, dan harga yang bersahabat.",
    ulasan: [
      { nama: "Yusuf H.", nilai: 5, teks: "Bawa rombongan 10 orang pun tetap kebagian meja, makanannya juga enak." },
      { nama: "Siti M.", nilai: 4, teks: "Harga bersahabat banget buat nongkrong sampai malam." }
    ]
  },
  {
    id: 17,
    nama_kafe: "Rutee Kopi",
    kawasan: "Sudirman / Arengka",
    wilayah: "Pekanbaru Kota",
    area: "Soekarno Hatta",
    alamat_singkat: "Jl. Soekarno Hatta, Labuh Baru Timur, Pekanbaru",
    kategori_utama: "Kumpul Komunitas & Malam",
    jam_buka: "10.00 – 00.00 WIB",
    rating: 4.7,
    lat: 0.5138,
    lng: 101.4192,
    cover_img: IMG_CLASSIC,
    gallery: [IMG_CLASSIC, IMG_NIGHT, IMG_GROUP],
    maps_query: "Rutee Kopi Soekarno Hatta Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 4, colokan_banyak: 4, buka_malam: 5, suasana_tenang: 3, dekat_pcr: 2, estetik_nongkrong: 4,
    unggul_karena: "Live music, area parkir luas, dan pilihan ruang indoor/outdoor/VIP untuk komunitas.",
    catatan: "Area indoor AC, outdoor, serta parkiran sangat luas; populer untuk tempat berkumpul rombongan besar pada sore hingga malam hari.",
    ulasan: [
      { nama: "Tio R.", nilai: 5, teks: "Seru banget buat malam mingguan bareng teman, tempatnya super lega." },
      { nama: "Nisa P.", nilai: 4, teks: "Fasilitas lengkap dan gampang diakses dari arah Arengka." }
    ]
  },
  {
    id: 18,
    nama_kafe: "Padussy Plus Coffee & Space",
    kawasan: "Sudirman / Arengka",
    wilayah: "Pekanbaru Kota",
    area: "Tangkerang Barat",
    alamat_singkat: "Jl. Lumba-Lumba, Tangkerang Barat, Pekanbaru",
    kategori_utama: "Co-Working Vibe & Diskusi",
    jam_buka: "09.00 – 23.00 WIB",
    rating: 4.8,
    lat: 0.4995,
    lng: 101.4352,
    cover_img: IMG_BAR,
    gallery: [IMG_BAR, IMG_WORKSPACE, IMG_MINIMAL],
    maps_query: "Padussy Plus Coffee and Space Pekanbaru",
    harga_terjangkau: 3, wifi_kencang: 5, colokan_banyak: 5, buka_malam: 4, suasana_tenang: 5, dekat_pcr: 2, estetik_nongkrong: 5,
    unggul_karena: "Suasana seperti co-working space yang rapi, bersih, dan tenang untuk kerja laptop berjam-jam.",
    catatan: "Memiliki ruang kerja indoor yang lapang, bersih, dan tenang sehingga nyaman dipakai bekerja dengan laptop dalam durasi panjang.",
    ulasan: [
      { nama: "Alvin C.", nilai: 5, teks: "Kalau butuh suasana fokus maksimal, Padussy pilihan paling aman." },
      { nama: "Maya D.", nilai: 5, teks: "Wi-Fi super stabil buat Zoom meeting dan kerjain proyek." }
    ]
  },
  {
    id: 19,
    nama_kafe: "Kedai Kopi Laris",
    kawasan: "Senapelan",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Dr. Leimena, Senapelan",
    alamat_singkat: "Jl. Dr. Leimena No. 26, Senapelan, Pekanbaru",
    kategori_utama: "Legendaris & Kopi Klasik",
    jam_buka: "06.30 – 17.00 WIB",
    rating: 4.7,
    lat: 0.5338,
    lng: 101.4412,
    cover_img: IMG_CLASSIC,
    gallery: [IMG_CLASSIC, IMG_KOPITIAM, IMG_LATTE],
    maps_query: "Kedai Kopi Laris Jl Dr Leimena Senapelan Pekanbaru",
    harga_terjangkau: 5, wifi_kencang: 3, colokan_banyak: 2, buka_malam: 1, suasana_tenang: 3, dekat_pcr: 4, estetik_nongkrong: 4,
    unggul_karena: "Ikon kuliner legendaris Senapelan sejak 1950 dengan kopi klasik dan sarapan roti srikaya.",
    catatan: "Kedai kopi bersejarah di jantung Senapelan yang terkenal dengan kopi O, kopi susu aren, serta sarapan klasik pagi hingga sore.",
    ulasan: [
      { nama: "Hendra W.", nilai: 5, teks: "Kopi hitam dan roti bakarnya otentik banget, wajib coba kalau main ke Senapelan." },
      { nama: "Cici L.", nilai: 4, teks: "Suasana nostalgia tempo dulu, rame terutama pas jam sarapan." }
    ]
  },
  {
    id: 20,
    nama_kafe: "PW Kupie Riau",
    kawasan: "Senapelan",
    wilayah: "Pekanbaru Kota",
    area: "Kampung Bandar, Senapelan",
    alamat_singkat: "Kawasan Kampung Bandar, Senapelan, Pekanbaru",
    kategori_utama: "Kopi Saring & Nongkrong Santai",
    jam_buka: "08.00 – 23.00 WIB",
    rating: 4.6,
    lat: 0.5356,
    lng: 101.4445,
    cover_img: IMG_KOPITIAM,
    gallery: [IMG_KOPITIAM, IMG_PATIO, IMG_GROUP],
    maps_query: "PW Kupie Riau Senapelan Pekanbaru",
    harga_terjangkau: 5, wifi_kencang: 4, colokan_banyak: 3, buka_malam: 5, suasana_tenang: 3, dekat_pcr: 4, estetik_nongkrong: 3,
    unggul_karena: "Harga sangat bersahabat, buka sampai malam, dan dekat akses Jembatan Siak dari arah Rumbai.",
    catatan: "Spot santai di kawasan Kampung Bandar Senapelan yang populer dengan kopi saring, teh tarik, dan menu makan malam ramah kantong.",
    ulasan: [
      { nama: "Zaki M.", nilai: 5, teks: "Dekat banget dari Rumbai lewat jembatan, teh tarik dan mie-nya mantap." },
      { nama: "Iqbal S.", nilai: 4, teks: "Tempat asik buat ngobrol santai bareng teman sampai malam." }
    ]
  },
  {
    id: 21,
    nama_kafe: "Kopi Kenangan Bukit Barisan",
    kawasan: "Tenayan Raya",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Bukit Barisan, Tenayan Raya",
    alamat_singkat: "Ruko Bukit Barisan, Tenayan Raya, Pekanbaru",
    kategori_utama: "Praktis & Favorit Tenayan",
    jam_buka: "07.00 – 22.00 WIB",
    rating: 4.6,
    lat: 0.4932,
    lng: 101.4940,
    cover_img: IMG_WARM,
    gallery: [IMG_WARM, IMG_MINIMAL, IMG_LATTE],
    maps_query: "Kopi Kenangan Bukit Barisan Tenayan Raya Pekanbaru",
    harga_terjangkau: 4, wifi_kencang: 4, colokan_banyak: 3, buka_malam: 4, suasana_tenang: 4, dekat_pcr: 2, estetik_nongkrong: 4,
    unggul_karena: "Kopi susu gula aren konsisten dengan akses mudah di jalan utama Tenayan Raya.",
    catatan: "Pilihan tempat ngopi nyaman dan praktis di kawasan berkembang Tenayan Raya untuk mampir santai ataupun buka laptop sejenak.",
    ulasan: [
      { nama: "Rina K.", nilai: 5, teks: "Gampang banget dijangkau dari arah Bukit Barisan, ruangannya bersih dan dingin." },
      { nama: "Feri N.", nilai: 4, teks: "Cocok buat beli kopi cepat atau duduk santai sore hari." }
    ]
  }
];

window.TIKUM_QUIZ = [
  {
    key: "tujuan",
    shortStep: "Tujuan",
    title: "Apa tujuan utama kunjunganmu hari ini?",
    sub: "Pilih aktivitas utama agar rekomendasi disesuaikan dengan kebutuhan ruang dan fasilitas.",
    options: [
      {
        value: "Belajar / Nugas",
        label: "Belajar & Mengerjakan Tugas",
        desc: "Membutuhkan meja nyaman, koneksi internet stabil, dan suasana yang mendukung fokus."
      },
      {
        value: "WFC / Kerja Laptop",
        label: "Work From Cafe (Buka Laptop)",
        desc: "Bekerja atau menyelesaikan proyek dalam durasi cukup lama dengan akses stopkontak memadai."
      },
      {
        value: "Nongkrong Santai",
        label: "Bersantai & Mengobrol",
        desc: "Menikmati kopi dan suasana tempat yang luas serta nyaman bersama teman."
      },
      {
        value: "Diskusi Kelompok",
        label: "Diskusi & Rapat Tim",
        desc: "Membutuhkan kapasitas meja yang cukup lega untuk berdiskusi bersama beberapa orang."
      }
    ]
  },
  {
    key: "suasana",
    shortStep: "Suasana",
    title: "Karakter suasana ruang seperti apa yang kamu inginkan?",
    sub: "Setiap coffee shop memiliki atmosfer ruang yang berbeda.",
    options: [
      {
        value: "Tenang & Kondusif",
        label: "Tenang & Kondusif",
        desc: "Minim kebisingan, pencahayaan baik, dan ideal untuk berkonsentrasi."
      },
      {
        value: "Kasual & Lega",
        label: "Kasual & Ruang Terbuka Lega",
        desc: "Suasana santai dengan sirkulasi ruang yang lapang untuk berbincang."
      },
      {
        value: "Modern & Estetik",
        label: "Interior Modern & Estetik",
        desc: "Tata ruang berdesain menarik, bersih, dan nyaman dipandang."
      }
    ]
  },
  {
    key: "budget",
    shortStep: "Anggaran",
    title: "Kisaran anggaran menu yang kamu inginkan?",
    sub: "Sesuaikan rentang harga minuman dan makanan pendamping.",
    options: [
      {
        value: "Ramah Mahasiswa",
        label: "Ramah Mahasiswa",
        desc: "Prioritaskan tempat dengan rentang harga menu yang ekonomis."
      },
      {
        value: "Menengah",
        label: "Standar Coffee Shop",
        desc: "Harga menengah yang seimbang dengan kenyamanan ruang dan kualitas kopi."
      },
      {
        value: "Fleksibel",
        label: "Fleksibel",
        desc: "Tidak membatasi harga selama fasilitas dan pengalaman tempatnya optimal."
      }
    ]
  },
  {
    key: "jarak",
    shortStep: "Wilayah",
    title: "Kawasan mana di Pekanbaru yang kamu utamakan?",
    sub: "Pilih jangkauan lokasi yang paling mudah kamu tuju hari ini.",
    options: [
      {
        value: "Area Rumbai (Dekat PCR)",
        label: "Area Rumbai (Sekitar Kampus PCR)",
        desc: "Lacof, Decaf, Terang Bintang, Gadoca, Monocsky, Blura, Papi, Riversip."
      },
      {
        value: "Pusat Kota Pekanbaru",
        label: "Pekanbaru Kota (Gobah, Panam, Sukajadi, dll.)",
        desc: "Tanakala, Lafera, Norma, Pairing, Laya Hub, TKP, Teko Kopi, dan lainnya."
      },
      {
        value: "Seluruh Pekanbaru & Rumbai",
        label: "Fleksibel (Seluruh Pekanbaru)",
        desc: "Kawasan bebas selama fasilitas tempatnya paling cocok dengan pilihanmu."
      }
    ]
  },
  {
    key: "fasilitas",
    shortStep: "Fasilitas",
    title: "Fasilitas pendukung apa yang paling diprioritaskan?",
    sub: "Langkah terakhir sebelum sistem menghitung 3 rekomendasi terbaik.",
    options: [
      {
        value: "Wi-Fi Cepat",
        label: "Koneksi Wi-Fi Cepat & Stabil",
        desc: "Prioritas utama untuk pertemuan daring, riset, dan pengunggahan dokumen."
      },
      {
        value: "Stopkontak Memadai",
        label: "Ketersediaan Stopkontak",
        desc: "Penting untuk penggunaan laptop atau perangkat elektronik dalam waktu lama."
      },
      {
        value: "Buka Malam / 24 Jam",
        label: "Jam Operasional Malam / 24 Jam",
        desc: "Tetap nyaman dikunjungi pada malam hari atau hingga larut."
      }
    ]
  }
];
