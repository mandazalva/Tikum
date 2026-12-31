# Tikum — Website Rekomendasi Coffee Shop Pekanbaru & Rumbai Berbasis Aljabar Matriks

**Tikum (Titik Kumpul)** adalah aplikasi web rekomendasi *coffee shop* populer di kawasan **Rumbai (sekitar kampus Politeknik Caltex Riau)** hingga **pusat Kota Pekanbaru**. Dibangun murni menggunakan **HTML5, CSS3, dan Vanilla JavaScript** tanpa backend server sehingga sangat ringan, responsif di perangkat *desktop* maupun *mobile* (*Bottom Navigation Bar*), dilengkapi **Peta Interaktif (Leaflet + OpenStreetMap)**, serta siap dijalankan langsung melalui **GitHub Pages**.

---

## Fitur Utama

1. **Rekomendasi Kuis 5 Pertanyaan:** Mencocokkan tujuan kunjungan, karakter suasana ruang, kisaran anggaran, jangkauan wilayah, dan fasilitas utama menjadi **3 rekomendasi terbaik**.
2. **Direktori & Peta Interaktif (Leaflet + OpenStreetMap):** Menampilkan pin lokasi 12 *coffee shop* populer beserta titik acuan **Kampus PCR** dan perhitungan jarak geografis lurus (`km dari PCR`).
3. **Navigasi Responsif Desktop & Mobile:** Dilengkapi *Top Navbar* bersih pada layar desktop dan *Bottom Navigation Bar* pada layar *smartphone*.
4. **Halaman Analisis Matriks (Transparansi Akademik):** Menampilkan seluruh matriks, rumus, hasil OBE, determinan, nilai/vektor eigen, serta grafik **Peta 2D Ruang Vektor (PCA)** secara *real-time*.

---

## Daftar 12 Coffee Shop Populer dalam Dataset

- **Kawasan Rumbai (Sekitar Kampus PCR):** Monocsky, Decaf Coffee, Cafe Blura, Papi Coffee, Riversip Coffee.
- **Kawasan Pekanbaru Kota:** Tanakala Coffee, Pairing Coffee, Laya Hub, Teko Kopi Arengka, Padussy Plus Coffee & Space, Rutee Kopi, Titik Kumpul Plata (TKP).

---

## Konsep Aljabar Matriks yang Diimplementasikan (`js/matrixEngine.js`)

| Konsep Perkuliahan | Rumus & Implementasi pada Proyek |
|---|---|
| **1. Dasar & Operasi Matriks** | Matriks fitur $A \in \mathbb{R}^{12 \times 7}$ (skala 1–5), vektor preferensi $\mathbf{u} \in \mathbb{R}^7$, transpose $A^T$, perkalian matriks bobot diagonal $B = A \cdot \operatorname{diag}(\mathbf{w})$, normalisasi baris L2 ($\hat{A}$), dan matriks kemiripan $S = \hat{A}\hat{A}^T$. |
| **2. Ruang Vektor** | *Dot Product* ($\mathbf{b}_i \cdot \mathbf{u}_w$), Norma Euclidean ($\|\mathbf{b}_i\|_2$), *Cosine Similarity* ($\cos \theta_i$), sudut antarvektor $\theta_i = \arccos(\cos\theta_i)$ dalam derajat, dan Jarak Euclidean $d(\mathbf{b}_i, \mathbf{u}_w) = \|\mathbf{b}_i - \mathbf{u}_w\|_2$. |
| **3. Operasi Baris Elementer (OBE), Rank & Determinan** | Eliminasi Gauss dengan *partial pivoting* untuk membentuk matriks Eselon Baris (REF), membuktikan $\operatorname{rank}(A) = 7$, serta menghitung determinan matriks kovarians $\det(C) = (-1)^s \prod_{i=1}^7 u_{ii}$. |
| **4. Nilai Eigen & Vektor Eigen (PCA 2D)** | Algoritma Rotasi Jacobi pada matriks kovarians simetris $C = \frac{1}{m-1} A_c^T A_c$ ($C\mathbf{v}_k = \lambda_k \mathbf{v}_k$) untuk memproyeksikan 7 dimensi kriteria ke **Peta 2D Ruang Vektor (PC1 vs PC2)** di HTML5 Canvas, serta memverifikasi $\det(C) = \prod_{k=1}^7 \lambda_k$. |

---

## Hasil Verifikasi Perhitungan (Untuk BAB IV Laporan Proyek)

- **Ordo Matriks Fitur $A$:** $12 \times 7$
- **Rank Matriks $A$ (hasil OBE):** $7$ (*full column rank*)
- **Nilai Eigen Matriks Kovarians $C$:** $\lambda = [2.0154,\ 1.3476,\ 0.3688,\ 0.1960,\ 0.0961,\ 0.0507,\ 0.0238]$
- **Variansi Terjelaskan PCA 2D (PC1 + PC2):** $82.06\%$
- **Verifikasi Determinan:** $\det_{\text{OBE}}(C) = 2.281843 \times 10^{-5} = \prod_{k=1}^{7} \lambda_k$ (*selisih relatif $8.91 \times 10^{-16}$*).

| Skenario Uji (5 Preferensi) | Rekomendasi #1 | Rekomendasi #2 | Rekomendasi #3 |
|---|---|---|---|
| **1. Belajar Fokus di Area Rumbai (Dekat PCR)** | **Decaf Coffee** (`99.45%`, $\theta=6.01^\circ$) | **Papi Coffee** (`98.41%`, $\theta=10.22^\circ$) | **Cafe Blura** (`97.78%`, $\theta=12.10^\circ$) |
| **2. Nongkrong Malam di Pusat Kota Pekanbaru** | **Tanakala Coffee** (`98.59%`, $\theta=9.65^\circ$) | **Rutee Kopi** (`98.27%`, $\theta=10.66^\circ$) | **Laya Hub** (`98.12%`, $\theta=11.12^\circ$) |
| **3. WFC Laptop di Pusat Kota Pekanbaru** | **Padussy Plus Coffee & Space** (`99.72%`, $\theta=4.29^\circ$) | **Pairing Coffee** (`99.29%`, $\theta=6.82^\circ$) | **Laya Hub** (`98.73%`, $\theta=9.16^\circ$) |

---

## Cara Menjalankan

1. Buka link **GitHub Pages** pada halaman utama repository, **atau**
2. Unduh repository ini lalu buka file `index.html` langsung di browser.

> **Catatan Dataset:** Nama *coffee shop* dan lokasi kawasan adalah tempat nyata yang populer di Rumbai dan Pekanbaru, sedangkan skor kriteria (skala 1–5) awal pada `js/data.js` merupakan data simulasi untuk pengujian model Aljabar Matriks.
