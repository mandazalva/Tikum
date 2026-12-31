# Tikum

**Pembangunan Sistem Rekomendasi Coffee Shop Berbasis Web Menggunakan Implementasi Konsep Aljabar Matriks dan Pemetaan Lokasi di Wilayah Pekanbaru**

Projek Akhir Mata Kuliah Aljabar Matriks  
Program Studi Teknik Informatika, Jurusan Teknologi Informasi, T.A. 2025/2026

---

## Tentang Projek

Di Kota Pekanbaru—khususnya kawasan Rumbai di sekitar kampus Politeknik Caltex Riau (PCR) hingga pusat kota—*coffee shop* tidak hanya berfungsi sebagai tempat bersantai, tetapi juga ruang utama bagi mahasiswa dan pekerja untuk mengerjakan tugas kuliah, *Work From Cafe* (WFC), maupun diskusi kelompok. Namun, pemilihan tempat sering kali masih dilakukan secara menebak-nebak atau sekadar mengikuti tren media sosial tanpa mempertimbangkan kecocokan fasilitas ruang.

Dari pengamatan terhadap kebiasaan mahasiswa dalam mencari tempat berkumpul (*titik kumpul*), ditemukan beberapa permasalahan:

- Sulit menentukan *coffee shop* yang benar-benar seimbang antara beberapa kriteria sekaligus, seperti ketenangan ruang, kecepatan Wi-Fi, ketersediaan stopkontak, jam operasional malam, dan keterjangkauan harga.
- Sebaran lokasi *coffee shop* populer cukup jauh antara kawasan Rumbai (seberang utara Sungai Siak, dekat kampus PCR) dan pusat Kota Pekanbaru (Sudirman, Gobah, Marpoyan, Sukajadi, hingga Arengka).
- Rekomendasi di grup percakapan sering bersifat subjektif dan memakan waktu tanpa dasar perbandingan yang terukur.
- Banyak aplikasi pencari tempat hanya menyaring berdasarkan satu kategori tunggal, bukan mengukur kemiripan menyeluruh terhadap kombinasi preferensi pengguna.

**Tikum (Titik Kumpul)** adalah aplikasi web rekomendasi *coffee shop* yang memodelkan setiap tempat dan preferensi pengguna sebagai elemen di dalam matriks dan ruang vektor berdimensi tujuh ($\mathbb{R}^7$). Pengguna cukup menjawab lima pertanyaan singkat dalam bahasa sehari-hari untuk memperoleh tiga rekomendasi *coffee shop* paling sesuai, melihat sebaran lokasinya pada peta interaktif, sekaligus meninjau pembuktian matematis Aljabar Matriks secara transparan.

---

## Cakupan Fitur dalam Kode Saat Ini

- **Rekomendasi Interaktif Lima Langkah:** Kuis lima pertanyaan (tujuan kunjungan, karakter suasana ruang, kisaran anggaran, jangkauan wilayah Rumbai/Pekanbaru Kota, dan fasilitas utama) yang dipetakan otomatis ke vektor preferensi $\mathbf{u}$ serta vektor bobot $\mathbf{w}$ untuk menghasilkan tiga rekomendasi teratas (*spotlight* peringkat #1 serta alternatif #2 dan #3).
- **Direktori 15 Coffee Shop Populer & Peta Interaktif:** Daftar dan peta interaktif menggunakan pencarian serta filter wilayah/kebutuhan yang sama (*Semua*, *Area Rumbai / Dekat PCR*, *Pekanbaru Kota*, *Kondusif WFC & Belajar*, dan *Buka Malam / 24 Jam*), dilengkapi titik acuan Kampus PCR dan perhitungan jarak lurus geografis (*Haversine*).
- **Integrasi Navigasi Lokasi & Berbagi Informasi:** Setiap kartu *coffee shop* menyediakan tombol fokus titik pada peta internal, tautan langsung ke Google Maps, serta fitur salin informasi lokasi dengan notifikasi melayang (*toast*) yang tidak menggeser konten halaman.
- **Halaman Analisis & Perhitungan Aljabar Matriks:** Menampilkan matriks fitur asli $A$, matriks berbobot $B$, matriks vektor satuan L2 ($\hat{A}$), hasil Operasi Baris Elementer (OBE) bentuk eselon baris beserta $\operatorname{rank}(A)$, tabel metrik ruang vektor (*dot product*, norma, *cosine similarity*, sudut $\theta$, jarak Euclidean), dekomposisi nilai eigen dan vektor eigen pada grafik Peta 2D Ruang Vektor (PCA Canvas), verifikasi determinan $\det(C) = \prod \lambda_k$, serta perbandingan kemiripan antara dua *coffee shop*.
- **Tampilan Konsisten & Responsif:** Desain bersih bertema terang (*putih–warm stone–charcoal*) yang responsif di desktop maupun ponsel, menggunakan *Top Navbar* pada layar besar dan *Bottom Navigation Bar* beserta pengalih *Daftar / Peta* pada layar ponsel.

**Batasan saat ini:** Aplikasi berjalan sepenuhnya di sisi klien (*client-side static web*) tanpa database server atau halaman login admin; perubahan data *coffee shop* dilakukan melalui berkas `js/data.js`. Nama tempat dan kawasan jalan merupakan lokasi nyata di Rumbai dan Pekanbaru, sedangkan nilai skor kriteria (skala 1–5) awal merupakan data simulasi untuk pengujian model Aljabar Matriks. Jarak yang ditampilkan merupakan jarak lurus geografis (*straight-line distance*) dari Kampus PCR, bukan jarak rute berkendara.

---

## Konsep Aljabar Matriks yang Diterapkan

Seluruh algoritma matematika diimplementasikan dari nol menggunakan Vanilla JavaScript di dalam `js/matrixEngine.js` tanpa pustaka komputasi matriks eksternal:

| Konsep Perkuliahan | Rumus & Implementasi dalam Kode |
|---|---|
| **Dasar & Operasi Matriks** | Pembentukan matriks fitur $A \in \mathbb{R}^{15 \times 7}$ (15 *coffee shop* $\times$ 7 kriteria skala 1–5), operasi transpose $A^T$, pembentukan matriks diagonal bobot $W = \operatorname{diag}(\mathbf{w})$, perkalian matriks $B = A \cdot W$, normalisasi baris L2 ($\hat{A}$), serta matriks kemiripan $S = \hat{A}\hat{A}^T$. |
| **Ruang Vektor** | Perhitungan hasil kali titik (*dot product*) $\mathbf{b}_i \cdot \mathbf{u}_w$, norma Euclidean $\|\mathbf{b}_i\|_2$, *Cosine Similarity* $\cos(\theta_i)$, besar sudut antarvektor $\theta_i = \arccos(\cos\theta_i)$ dalam derajat, dan jarak Euclidean $d(\mathbf{b}_i, \mathbf{u}_w) = \|\mathbf{b}_i - \mathbf{u}_w\|_2$. |
| **Operasi Baris Elementer (OBE), Rank, & Determinan** | Eliminasi Gauss dengan *partial pivoting* (pertukaran baris $R_i \leftrightarrow R_p$ dan eliminasi baris $R_k \leftarrow R_k - cR_r$) untuk membentuk matriks eselon baris (*Row Echelon Form*), menentukan $\operatorname{rank}(A) = 7$, serta menghitung determinan matriks kovarians $\det(C) = (-1)^s \prod_{i=1}^{7} u_{ii}$. |
| **Nilai Eigen & Vektor Eigen (PCA 2D)** | Dekomposisi matriks kovarians simetris $C = \frac{1}{m-1} A_c^T A_c$ menggunakan algoritma rotasi Jacobi ($C\mathbf{v}_k = \lambda_k \mathbf{v}_k$) untuk memproyeksikan data 7 dimensi ke bidang 2D ($Z_{2D} = A_c[\mathbf{v}_1\ \mathbf{v}_2]$) dan memverifikasi identitas $\det(C) = \prod_{k=1}^{7} \lambda_k$. |

### Ringkasan Verifikasi Perhitungan pada Dataset Saat Ini ($15 \times 7$)

- **Ordo & Rank Matriks Fitur $A$:** Ordo $15 \times 7$ dengan $\operatorname{rank}(A) = 7$ (*full column rank*).
- **Nilai Eigen Matriks Kovarians $C$:** $\lambda = [1.9887,\ 1.2357,\ 0.4010,\ 0.2891,\ 0.1761,\ 0.0475,\ 0.0237]$ (2 komponen utama pertama menjelaskan **77,47%** total variansi data).
- **Verifikasi Determinan:** $\det_{\text{OBE}}(C) = 5.648739 \times 10^{-5}$ identik dengan hasil kali nilai eigen $\prod_{k=1}^{7} \lambda_k = 5.648739 \times 10^{-5}$ (galat relatif $3.00 \times 10^{-15}$).

| Skenario Pengujian (5 Preferensi) | Peringkat #1 | Peringkat #2 | Peringkat #3 |
|---|---|---|---|
| **Belajar Fokus di Area Rumbai (Dekat PCR)** | Decaf Coffee (`99,45%`, $\theta=6,01^\circ$) | Kedai Terang Bintang (`98,90%`, $\theta=8,50^\circ$) | Papi Coffee (`98,41%`, $\theta=10,22^\circ$) |
| **Nongkrong Malam di Pusat Kota Pekanbaru** | Tanakala Coffee (`98,59%`, $\theta=9,65^\circ$) | Rutee Kopi (`98,27%`, $\theta=10,66^\circ$) | Laya Hub (`98,12%`, $\theta=11,12^\circ$) |
| **WFC Laptop di Pusat Kota Pekanbaru** | Padussy Plus Coffee & Space (`99,72%`, $\theta=4,29^\circ$) | Pairing Coffee (`99,29%`, $\theta=6,82^\circ$) | Laya Hub (`98,73%`, $\theta=9,16^\circ$) |

---

## Anggota Kelompok

Kelas 2 TI E

| No | Nama | NIM |
|---|---|---|
| 1 | Zalva Zahiyah Manda Davia Putri | 2555301209 |
| 2 | Raditya Maulana | 2555301161 |

---

## Teknologi yang Digunakan

| Bagian | Teknologi |
|---|---|
| Struktur halaman | HTML5 Semantik |
| Tampilan & tata letak | CSS3 (*Custom Properties*, CSS Grid, Flexbox, Media Queries) |
| Mesin matriks & interaksi | Vanilla JavaScript (ES6+) |
| Visualisasi ruang vektor 2D | HTML5 Canvas API |
| Peta lokasi interaktif | Leaflet 1.9 + OpenStreetMap |
| Render rumus matematika | KaTeX 0.16 |
| Tipografi & ikon | Google Fonts (*Inter*), Inline Monoline SVG Icon |
| Deployment | GitHub Pages |

---

## Halaman dan Navigasi Aplikasi

| Menu / Tampilan | Fungsi Utama |
|---|---|
| **Beranda** (`#view-beranda`) | Ringkasan aplikasi, alur kerja 3 langkah, dan cuplikan 6 *coffee shop* populer di Pekanbaru & Rumbai |
| **Rekomendasi** (`#view-cari`) | Kuis interaktif 5 langkah beserta tampilan hasil 3 rekomendasi terbaik (*spotlight* #1 dan alternatif #2–#3) |
| **Direktori & Peta** (`#view-daftar`) | Pencarian teks, filter kategori/wilayah, kartu 15 *coffee shop*, dan peta interaktif Leaflet dengan pin bernomor serta titik acuan PCR |
| **Analisis Matriks** (`#view-matriks`) | Rincian matematis lengkap: vektor preferensi & bobot, matriks $A/B/\hat{A}$, hasil OBE & rank, tabel ruang vektor, grafik PCA 2D, nilai eigen, determinan, dan perbandingan dua kafe |

Pada layar desktop digunakan navigasi atas (*sticky top navbar*) dan *footer*. Pada layar ponsel (`≤ 768px`), menu beralih otomatis ke *bottom navigation bar* di bagian bawah layar.

---

## Struktur Direktori Projek

```text
Tikum/
├── index.html          # Kerangka halaman utama dan empat tampilan navigasi
├── css/
│   └── style.css       # Variabel warna, komponen UI, tata letak peta, dan aturan responsif
├── js/
│   ├── data.js         # Dataset 15 coffee shop Rumbai-Pekanbaru, titik acuan PCR, dan daftar kuis
│   ├── matrixEngine.js # Implementasi murni operasi matriks, ruang vektor, OBE, determinan, dan eigen
│   └── app.js          # Logika interaksi antarmuka, peta Leaflet, dan penggambaran grafik Canvas PCA
└── README.md           # Dokumentasi projek
```

---

## Cara Instalasi dan Menjalankan Aplikasi

### 1. Persiapan

Aplikasi ini tidak membutuhkan server *backend* atau kompilasi *build tool*. Anda hanya memerlukan:

| Perangkat Lunak | Kebutuhan | Keterangan |
|---|---|---|
| Browser modern | Wajib | Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari |
| Koneksi internet | Disarankan | Diperlukan untuk memuat ubin peta OpenStreetMap, font *Inter*, rumus KaTeX, dan foto sampul |
| Git | Opsional | Digunakan jika ingin mengunduh (*clone*) atau mengelola riwayat kode |
| VS Code + ekstensi *Live Server* | Opsional | Memudahkan pengujian otomatis saat mengedit kode |

### 2. Clone Repository

```bash
git clone https://github.com/mandazalva/Tikum.git
cd Tikum
```

### 3. Menjalankan Aplikasi secara Lokal

Pilih salah satu cara berikut:

**Pilihan A: Buka Langsung di Browser (paling mudah)**  
Buka folder `Tikum` melalui File Explorer (Windows) atau Finder (macOS), kemudian klik dua kali berkas `index.html`.

**Pilihan B: Menggunakan VS Code Live Server**  
Buka folder `Tikum` di Visual Studio Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.

**Pilihan C: Menggunakan Server HTTP Lokal (Python / Node.js)**  
```bash
# Menggunakan Python 3
python -m http.server 5500
```
Kemudian buka `http://localhost:5500` di browser.

### 4. Mengakses Versi Online (GitHub Pages)

Aplikasi yang telah di-*deploy* dapat diakses langsung tanpa instalasi melalui tautan:  
https://mandazalva.github.io/Tikum/

---

## Panduan Singkat Tampilan dan Pembaruan Data

Agar tampilan tetap konsisten saat menambah komponen baru, gunakan kelas dasar yang tersedia di `css/style.css`:

```html
<!-- Tombol utama dan tombol garis tepi -->
<button type="button" class="btn btn-primary">Simpan Pilihan</button>
<button type="button" class="btn btn-outline">Lihat Detail</button>

<!-- Panel bagian perhitungan matriks -->
<div class="math-card">
  <div class="math-card-head">
    <span class="math-step-badge">01</span>
    <h3>Judul Bagian Analisis</h3>
  </div>
</div>
```

**Menambah atau mengubah data *coffee shop*:**  
Buka berkas `js/data.js` dan tambahkan objek baru ke dalam array `window.TIKUM_CAFES`. Pastikan ketujuh properti kriteria (`harga_terjangkau`, `wifi_kencang`, `colokan_banyak`, `buka_malam`, `suasana_tenang`, `dekat_pcr`, dan `estetik_nongkrong`) bernilai angka bulat `1` sampai `5`, serta properti `lat` dan `lng` berisi koordinat desimal yang valid agar pin muncul pada peta dan lolos validasi `validateDataset()` di `js/matrixEngine.js`.

---

## Mengatasi Masalah yang Sering Terjadi

| Masalah | Solusi |
|---|---|
| Peta interaktif terlihat abu-abu atau kosong sebagian | Pastikan perangkat terhubung ke internet agar ubin peta OpenStreetMap termuat, lalu beralih kembali ke tab **Direktori & Peta** atau tekan tombol **Tampilkan Semua**. |
| Di tampilan HP, peta tidak langsung terlihat pada menu Direktori | Pada layar ponsel, tampilan bawaan menampilkan daftar kartu terlebih dahulu. Tekan tombol pengalih **Peta** di sebelah kanan baris filter untuk menampilkan peta penuh. |
| Notasi rumus pada menu Analisis Matriks tampil sebagai teks biasa | Pustaka KaTeX dimuat melalui CDN; periksa koneksi internet lalu muat ulang halaman dengan `Ctrl + F5`. |
| Perubahan pada `style.css` atau `data.js` belum muncul di browser | Browser masih menyimpan *cache* lama; tekan `Ctrl + F5` (Windows) atau `Cmd + Shift + R` (macOS) untuk memuat ulang paksa. |
| Muncul pesan error validasi dataset di Console browser | Periksa objek yang baru diubah di `js/data.js`; pastikan tidak ada nilai kriteria yang kosong, bukan angka, atau berada di luar rentang `1`–`5`. |
| Perubahan yang baru di-*push* belum muncul di link GitHub Pages | Proses pembaruan GitHub Pages biasanya membutuhkan waktu sekitar 1–2 menit setelah `git push`, kemudian muat ulang halaman dengan `Ctrl + F5`. |
