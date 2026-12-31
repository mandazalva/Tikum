/**
 * js/data.js
 * Dataset 15 Coffee Shop Populer di Kawasan Rumbai (Sekitar PCR) & Kota Pekanbaru
 * untuk aplikasi web "Tikum (Titik Kumpul)".
 *
 * KETERANGAN DATASET:
 * - Seluruh nama coffee shop, kawasan jalan, dan perkiraan titik koordinat berada di
 *   kawasan nyata Rumbai (dekat kampus PCR) maupun pusat Kota Pekanbaru.
 * - Nilai kriteria (skala 1 s.d. 5) merupakan data simulasi awal untuk pengujian model
 *   Aljabar Matriks dan dapat disesuaikan berdasarkan survei lapangan.
 */

window.TIKUM_LANDMARK_PCR = {
  nama: "Kampus Politeknik Caltex Riau (PCR)",
  alamat: "Jl. Umban Sari No. 1, Rumbai, Pekanbaru",
  lat: 0.5711,
  lng: 101.4253
};

window.TIKUM_CRITERIA = [
  { key: "harga_terjangkau", label: "Harga Bersahabat", badge: "Harga Bersahabat", shortLabel: "Harga" },
  { key: "wifi_kencang", label: "Koneksi Wi-Fi", badge: "Wi-Fi Cepat", shortLabel: "Wi-Fi" },
  { key: "colokan_banyak", label: "Ketersediaan Stopkontak", badge: "Stopkontak Memadai", shortLabel: "Stopkontak" },
  { key: "buka_malam", label: "Jam Operasional Malam", badge: "Buka Malam", shortLabel: "Jam Malam" },
  { key: "suasana_tenang", label: "Ketenangan Ruang", badge: "Ruang Kondusif", shortLabel: "Kondusif" },
  { key: "dekat_pcr", label: "Akses dari Kampus PCR", badge: "Area Rumbai (Dekat PCR)", shortLabel: "Akses PCR" },
  { key: "estetik_nongkrong", label: "Kenyamanan & Interior", badge: "Area Luas & Nyaman", shortLabel: "Kenyamanan" }
];

window.TIKUM_CAFES = [
  {
    id: 1,
    nama_kafe: "Tanakala Coffee",
    wilayah: "Pekanbaru Kota",
    area: "Marpoyan Damai",
    alamat_singkat: "Jl. Cempedak No. 16, Wonorejo, Pekanbaru",
    kategori_utama: "24 Jam • WFC & Nongkrong",
    lat: 0.5028,
    lng: 101.4468,
    cover_img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=70",
    maps_query: "Tanakala Coffee Jl Cempedak Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 5,
    colokan_banyak: 4,
    buka_malam: 5,
    suasana_tenang: 4,
    dekat_pcr: 2,
    estetik_nongkrong: 5,
    catatan: "Salah satu coffee shop paling populer di Pekanbaru yang beroperasi 24 jam dengan ruang nyaman serta pilihan kopi dan makanan lengkap."
  },
  {
    id: 2,
    nama_kafe: "Lacof Coffee",
    wilayah: "Rumbai",
    area: "Umban Sari (Danau Unilak)",
    alamat_singkat: "Jl. Datuk Raja Ali Haji (Area Danau Unilak), Umban Sari, Rumbai",
    kategori_utama: "View Danau • Dekat PCR",
    lat: 0.5762,
    lng: 101.4258,
    cover_img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=70",
    maps_query: "Lacof Coffee Unilak Rumbai Pekanbaru",
    harga_terjangkau: 5,
    wifi_kencang: 4,
    colokan_banyak: 3,
    buka_malam: 4,
    suasana_tenang: 5,
    dekat_pcr: 5,
    estetik_nongkrong: 5,
    catatan: "Terletak sangat dekat dari PCR di tepi Danau Unilak dengan suasana asri, tenang, dan pemandangan sore yang menjadi favorit mahasiswa Rumbai."
  },
  {
    id: 3,
    nama_kafe: "Kedai Terang Bintang",
    wilayah: "Rumbai",
    area: "Limbungan Baru, Rumbai",
    alamat_singkat: "Jl. Embun Pagi IV No. 4, Limbungan Baru, Rumbai",
    kategori_utama: "Populer Rumbai • Ramah Mahasiswa",
    lat: 0.5564,
    lng: 101.4385,
    cover_img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=70",
    maps_query: "Kedai Terang Bintang Rumbai Pekanbaru",
    harga_terjangkau: 5,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 4,
    suasana_tenang: 4,
    dekat_pcr: 4,
    estetik_nongkrong: 4,
    catatan: "Salah satu tempat ngopi dan berkumpul populer di kawasan Limbungan Baru Rumbai dengan suasana hangat serta harga menu yang bersahabat."
  },
  {
    id: 4,
    nama_kafe: "Gadoca Coffee x Masrum Yangti",
    wilayah: "Rumbai",
    area: "Umban Sari, Rumbai",
    alamat_singkat: "Kawasan Jl. Umban Sari (Dekat PCR), Rumbai",
    kategori_utama: "Dekat PCR • Nongkrong & Makan",
    lat: 0.5688,
    lng: 101.4272,
    cover_img: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=600&q=70",
    maps_query: "Gadoca Coffee x Masrum Yangti Rumbai Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 5,
    suasana_tenang: 3,
    dekat_pcr: 5,
    estetik_nongkrong: 4,
    catatan: "Berada sangat dekat dari kampus PCR di kawasan Umban Sari, populer di kalangan mahasiswa untuk berkumpul sore hingga malam hari."
  },
  {
    id: 5,
    nama_kafe: "Monocsky",
    wilayah: "Rumbai",
    area: "Jl. Pramuka, Rumbai",
    alamat_singkat: "Jl. Pramuka, Rumbai, Pekanbaru",
    kategori_utama: "Area Terbuka Luas • City View",
    lat: 0.5695,
    lng: 101.4548,
    cover_img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=70",
    maps_query: "Monocsky Rumbai Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 4,
    colokan_banyak: 3,
    buka_malam: 5,
    suasana_tenang: 4,
    dekat_pcr: 5,
    estetik_nongkrong: 5,
    catatan: "Coffee shop populer di Rumbai dengan area terbuka yang sangat luas dan pemandangan lanskap kota dari ketinggian, ideal untuk sore hingga malam."
  },
  {
    id: 6,
    nama_kafe: "Decaf Coffee",
    wilayah: "Rumbai",
    area: "Yos Sudarso, Rumbai",
    alamat_singkat: "Kawasan Jl. Yos Sudarso, Rumbai",
    kategori_utama: "WFC & Diskusi Kelompok",
    lat: 0.5582,
    lng: 101.4342,
    cover_img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=70",
    maps_query: "Decaf Coffee Rumbai Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 5,
    colokan_banyak: 5,
    buka_malam: 4,
    suasana_tenang: 5,
    dekat_pcr: 5,
    estetik_nongkrong: 4,
    catatan: "Ruang duduk luas dan kondusif dekat kampus PCR, menjadi rujukan utama mahasiswa untuk mengerjakan tugas, WFC, maupun diskusi tim."
  },
  {
    id: 7,
    nama_kafe: "Cafe Blura",
    wilayah: "Rumbai",
    area: "Khayangan, Rumbai",
    alamat_singkat: "Jl. Khayangan Gg. Gandasari, Rumbai",
    kategori_utama: "Indoor Modern & Taman Asri",
    lat: 0.5628,
    lng: 101.4426,
    cover_img: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=70",
    maps_query: "Cafe Blura Khayangan Rumbai Pekanbaru",
    harga_terjangkau: 3,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 4,
    suasana_tenang: 5,
    dekat_pcr: 5,
    estetik_nongkrong: 5,
    catatan: "Mengusung arsitektur kaca modern dengan area halaman pepohonan yang sejuk dan luas, nyaman untuk belajar fokus maupun berkumpul."
  },
  {
    id: 8,
    nama_kafe: "Papi Coffee",
    wilayah: "Rumbai",
    area: "Rumbai Pesisir",
    alamat_singkat: "Jl. Paus No. 1, Limbungan Baru, Rumbai",
    kategori_utama: "Ruang Nyaman & Kasual",
    lat: 0.5535,
    lng: 101.4448,
    cover_img: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=70",
    maps_query: "Papi Coffee Jl Paus Rumbai Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 5,
    colokan_banyak: 4,
    buka_malam: 4,
    suasana_tenang: 4,
    dekat_pcr: 4,
    estetik_nongkrong: 5,
    catatan: "Tempat populer di Rumbai dengan ruang indoor sofa ber-AC serta area halaman belakang yang lega untuk bekerja maupun bersantai."
  },
  {
    id: 9,
    nama_kafe: "Riversip Coffee",
    wilayah: "Rumbai",
    area: "Pesisir Sungai Siak, Rumbai",
    alamat_singkat: "Jl. Pesisir (Bawah Jembatan Siak IV), Rumbai",
    kategori_utama: "Tepi Sungai & Sore Santai",
    lat: 0.5408,
    lng: 101.4492,
    cover_img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=70",
    maps_query: "Riversip Coffee Rumbai Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 3,
    colokan_banyak: 3,
    buka_malam: 4,
    suasana_tenang: 4,
    dekat_pcr: 4,
    estetik_nongkrong: 5,
    catatan: "Menawarkan suasana terbuka di tepi Sungai Siak dengan latar Jembatan Siak IV yang ikonik, cocok untuk melepas penat sore hingga malam."
  },
  {
    id: 10,
    nama_kafe: "Pairing Coffee",
    wilayah: "Pekanbaru Kota",
    area: "Jl. Jend. Sudirman",
    alamat_singkat: "Jl. Jend. Sudirman No. 369, Pekanbaru",
    kategori_utama: "Fokus Kerja & Specialty Coffee",
    lat: 0.5056,
    lng: 101.4530,
    cover_img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=70",
    maps_query: "Pairing Coffee Sudirman Pekanbaru",
    harga_terjangkau: 3,
    wifi_kencang: 5,
    colokan_banyak: 5,
    buka_malam: 4,
    suasana_tenang: 5,
    dekat_pcr: 3,
    estetik_nongkrong: 5,
    catatan: "Berlokasi strategis di jantung Jalan Sudirman dengan pencahayaan nyaman, tenang, serta fasilitas stopkontak dan Wi-Fi yang sangat mendukung WFC."
  },
  {
    id: 11,
    nama_kafe: "Laya Hub",
    wilayah: "Pekanbaru Kota",
    area: "Sukajadi / Marpoyan",
    alamat_singkat: "Jl. Merak, Sukajadi, Pekanbaru",
    kategori_utama: "24 Jam • Space Komunal Luas",
    lat: 0.5174,
    lng: 101.4368,
    cover_img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=70",
    maps_query: "Laya Hub Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 5,
    colokan_banyak: 5,
    buka_malam: 5,
    suasana_tenang: 4,
    dekat_pcr: 2,
    estetik_nongkrong: 5,
    catatan: "Coffee shop modern 24 jam berkapasitas luas dengan pemisahan area indoor untuk mengerjakan tugas dan area komunal untuk berkumpul."
  },
  {
    id: 12,
    nama_kafe: "Teko Kopi Arengka",
    wilayah: "Pekanbaru Kota",
    area: "Soekarno Hatta (Arengka)",
    alamat_singkat: "Jl. Soekarno Hatta (Simpang Arengka), Pekanbaru",
    kategori_utama: "Kapasitas Luas & Ramah Budget",
    lat: 0.4961,
    lng: 101.4188,
    cover_img: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=600&q=70",
    maps_query: "Teko Kopi Arengka Pekanbaru",
    harga_terjangkau: 5,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 5,
    suasana_tenang: 3,
    dekat_pcr: 2,
    estetik_nongkrong: 4,
    catatan: "Salah satu tempat ngopi terpopuler di Pekanbaru dengan area sangat lega, ragam menu makanan lengkap, dan harga yang bersahabat."
  },
  {
    id: 13,
    nama_kafe: "Padussy Plus Coffee & Space",
    wilayah: "Pekanbaru Kota",
    area: "Tangkerang Barat",
    alamat_singkat: "Jl. Lumba-Lumba, Tangkerang Barat, Pekanbaru",
    kategori_utama: "Co-Working Vibe & Diskusi",
    lat: 0.4995,
    lng: 101.4352,
    cover_img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=70",
    maps_query: "Padussy Plus Coffee and Space Pekanbaru",
    harga_terjangkau: 3,
    wifi_kencang: 5,
    colokan_banyak: 5,
    buka_malam: 4,
    suasana_tenang: 5,
    dekat_pcr: 2,
    estetik_nongkrong: 5,
    catatan: "Memiliki ruang kerja indoor yang lapang, bersih, dan tenang sehingga nyaman dipakai bekerja dengan laptop dalam durasi panjang."
  },
  {
    id: 14,
    nama_kafe: "Rutee Kopi",
    wilayah: "Pekanbaru Kota",
    area: "Labuh Baru Timur",
    alamat_singkat: "Jl. Soekarno Hatta, Labuh Baru Timur, Pekanbaru",
    kategori_utama: "Kumpul Komunitas & Malam",
    lat: 0.5138,
    lng: 101.4192,
    cover_img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=70",
    maps_query: "Rutee Kopi Soekarno Hatta Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 5,
    suasana_tenang: 3,
    dekat_pcr: 2,
    estetik_nongkrong: 4,
    catatan: "Area indoor AC, outdoor, serta parkiran sangat luas; populer untuk tempat berkumpul rombongan besar pada sore hingga malam hari."
  },
  {
    id: 15,
    nama_kafe: "Titik Kumpul Plata (TKP)",
    wilayah: "Pekanbaru Kota",
    area: "Sail / Gobah",
    alamat_singkat: "Jl. Hang Jebat, Sail (Kawasan Gobah), Pekanbaru",
    kategori_utama: "Area Super Luas & Ruang Rapat",
    lat: 0.5186,
    lng: 101.4584,
    cover_img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=70",
    maps_query: "Titik Kumpul Plata Hang Jebat Pekanbaru",
    harga_terjangkau: 4,
    wifi_kencang: 4,
    colokan_banyak: 4,
    buka_malam: 5,
    suasana_tenang: 3,
    dekat_pcr: 3,
    estetik_nongkrong: 4,
    catatan: "Populer di kawasan Gobah dengan kapasitas ruang indoor, outdoor, dan ruang meeting yang sangat lega serta mudah diakses dari jembatan Siak."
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
    title: "Jangkauan lokasi mana yang kamu utamakan?",
    sub: "Kamu dapat memilih area sekitar kampus PCR di Rumbai atau langsung menuju pusat Kota Pekanbaru.",
    options: [
      {
        value: "Area Rumbai (Dekat PCR)",
        label: "Area Rumbai (Sekitar Kampus PCR)",
        desc: "Prioritaskan coffee shop populer yang berada di kawasan Rumbai dan mudah dijangkau dari kampus."
      },
      {
        value: "Pusat Kota Pekanbaru",
        label: "Pusat Kota Pekanbaru",
        desc: "Ingin mencari suasana baru di kawasan Sudirman, Gobah, Marpoyan, Sukajadi, atau Arengka."
      },
      {
        value: "Seluruh Pekanbaru & Rumbai",
        label: "Fleksibel (Rumbai maupun Pekanbaru Kota)",
        desc: "Lokasi tidak masalah selama tempatnya paling sesuai dengan kriteria di atas."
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
