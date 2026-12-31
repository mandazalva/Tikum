/**
 * js/matrixEngine.js
 * Mesin Perhitungan Aljabar Matriks Murni (Vanilla JavaScript) untuk Website "Tikum".
 *
 * Seluruh operasi ditulis dari nol tanpa library matematika eksternal agar setiap
 * rumus dan algoritma perkuliahan Aljabar Matriks dapat dipelajari dan diverifikasi:
 * 1. Dasar & Operasi Matriks : Matriks fitur A (m x n), Transpose A^T, Matriks Diagonal diag(w),
 *                              Perkalian Matriks (B = A * diag(w)), Normalisasi Vektor Satuan L2.
 * 2. Ruang Vektor            : Dot Product, Norma Euclidean ||v||_2, Cosine Similarity cos(theta),
 *                              Sudut Antarvektor theta (derajat), Jarak Euclidean, Matriks Kemiripan S = A_hat * A_hat^T.
 * 3. OBE, Rank & Determinan  : Eliminasi Gauss (Operasi Baris Elementer / OBE) dengan partial pivoting
 *                              untuk memperoleh Bentuk Eselon Baris (REF), Rank(A), dan det(C).
 * 4. Nilai & Vektor Eigen    : Algoritma Rotasi Jacobi pada matriks kovarians simetris C untuk
 *                              Principal Component Analysis (PCA) -> Proyeksi Peta 2D Ruang Vektor.
 */

(function (global) {
  "use strict";

  // ============================================================================
  // 1. VALIDASI & OPERASI DASAR MATRIKS
  // ============================================================================

  function validateDataset(cafes, criteriaList) {
    if (!Array.isArray(cafes) || cafes.length === 0) {
      throw new Error("Dataset kafe kosong. Minimal harus terdapat 1 coffee shop.");
    }
    if (!Array.isArray(criteriaList) || criteriaList.length === 0) {
      throw new Error("Daftar kriteria kosong.");
    }
    cafes.forEach((cafe, idx) => {
      criteriaList.forEach((crit) => {
        const val = Number(cafe[crit.key]);
        if (!Number.isFinite(val) || val < 1 || val > 5) {
          throw new Error(
            `Nilai kriteria '${crit.key}' pada baris ke-${idx + 1} (${cafe.nama_kafe || "Tanpa Nama"}) tidak valid.`
          );
        }
      });
    });
  }

  /** Membentuk matriks fitur A berukuran m x n dari daftar objek kafe */
  function buildFeatureMatrix(cafes, criteriaList) {
    validateDataset(cafes, criteriaList);
    return cafes.map((cafe) => criteriaList.map((c) => Number(cafe[c.key])));
  }

  /** Transpose matriks M (m x n) -> M^T (n x m) */
  function transpose(M) {
    const m = M.length;
    const n = M[0].length;
    const T = Array.from({ length: n }, () => new Array(m).fill(0));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        T[j][i] = M[i][j];
      }
    }
    return T;
  }

  /** Membentuk matriks diagonal n x n dari vektor w berukuran n */
  function diagMatrix(vec) {
    const n = vec.length;
    return Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (__, j) => (i === j ? Number(vec[i]) : 0))
    );
  }

  /** Perkalian dua matriks P (m x k) dan Q (k x n) -> R (m x n) */
  function multiplyMatrices(P, Q) {
    const m = P.length;
    const k = P[0].length;
    const k2 = Q.length;
    const n = Q[0].length;
    if (k !== k2) {
      throw new Error(`Ukuran matriks tidak sesuai untuk perkalian: (${m}x${k}) dengan (${k2}x${n}).`);
    }
    const R = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        let sum = 0;
        for (let t = 0; t < k; t++) {
          sum += P[i][t] * Q[t][j];
        }
        R[i][j] = sum;
      }
    }
    return R;
  }

  /** Perkalian matriks M (m x n) dengan vektor kolom v (n) -> hasil vektor (m) */
  function multiplyMatrixVector(M, v) {
    return M.map((row) => dotProduct(row, v));
  }

  // ============================================================================
  // 2. RUANG VEKTOR (DOT PRODUCT, NORMA, COSINE SIMILARITY, JARAK EUCLIDEAN)
  // ============================================================================

  /** Hasil kali titik (Dot Product): a . b = sum(a_j * b_j) */
  function dotProduct(a, b) {
    let sum = 0;
    for (let j = 0; j < a.length; j++) {
      sum += a[j] * b[j];
    }
    return sum;
  }

  /** Norma Euclidean (panjang vektor di R^n): ||v||_2 = sqrt(v . v) */
  function euclideanNorm(v) {
    return Math.sqrt(dotProduct(v, v));
  }

  /** Normalisasi vektor satuan L2: v_hat = v / ||v||_2 */
  function normalizeVectorL2(v) {
    const norm = euclideanNorm(v);
    if (norm === 0) return v.map(() => 0);
    return v.map((val) => val / norm);
  }

  /** Normalisasi setiap baris matriks menjadi vektor satuan L2 */
  function l2NormalizeRows(M) {
    return M.map((row) => normalizeVectorL2(row));
  }

  /** Jarak Euclidean antara dua vektor di R^n: d(a, b) = ||a - b||_2 */
  function euclideanDistance(a, b) {
    let sumSq = 0;
    for (let j = 0; j < a.length; j++) {
      const diff = a[j] - b[j];
      sumSq += diff * diff;
    }
    return Math.sqrt(sumSq);
  }

  /** Cosine Similarity & sudut theta (derajat) antara dua vektor */
  function cosineMetrics(a, b) {
    const dot = dotProduct(a, b);
    const normA = euclideanNorm(a);
    const normB = euclideanNorm(b);
    const rawCos = normA > 0 && normB > 0 ? dot / (normA * normB) : 0;
    const cosSim = Math.max(-1, Math.min(1, rawCos));
    const angleDeg = (Math.acos(cosSim) * 180) / Math.PI;
    return { dot, normA, normB, cosSim, angleDeg };
  }

  // ============================================================================
  // 3. OPERASI BARIS ELEMENTER (OBE) — BENTUK ESELON BARIS, RANK, & DETERMINAN
  // ============================================================================

  /**
   * Eliminasi Gauss menggunakan Operasi Baris Elementer (OBE) dengan partial pivoting:
   * - Operasi 1: Pertukaran dua baris (R_i <-> R_p)
   * - Operasi 2: Eliminasi baris bawah (R_k <- R_k - faktor * R_r)
   * Mengembalikan matriks Eselon Baris (REF), rank, jumlah tukar baris, dan log langkah OBE.
   */
  function gaussianEliminationOBE(matrix, eps = 1e-10) {
    const m = matrix.length;
    const n = matrix[0].length;
    const U = matrix.map((row) => row.slice());
    let swaps = 0;
    let pivotRow = 0;
    const stepsLog = [];

    for (let col = 0; col < n && pivotRow < m; col++) {
      // Cari elemen pivot terbesar secara absolut pada kolom ini (partial pivoting)
      let maxRow = pivotRow;
      let maxVal = Math.abs(U[pivotRow][col]);
      for (let i = pivotRow + 1; i < m; i++) {
        if (Math.abs(U[i][col]) > maxVal) {
          maxVal = Math.abs(U[i][col]);
          maxRow = i;
        }
      }

      if (maxVal <= eps) {
        continue; // Kolom ini tidak memiliki pivot bukan-nol
      }

      if (maxRow !== pivotRow) {
        const temp = U[pivotRow];
        U[pivotRow] = U[maxRow];
        U[maxRow] = temp;
        swaps += 1;
        if (stepsLog.length < 8) {
          stepsLog.push(`Tukar baris: R${pivotRow + 1} ↔ R${maxRow + 1}`);
        }
      }

      const pivotVal = U[pivotRow][col];
      for (let i = pivotRow + 1; i < m; i++) {
        const factor = U[i][col] / pivotVal;
        if (Math.abs(factor) > eps) {
          for (let j = col; j < n; j++) {
            U[i][j] -= factor * U[pivotRow][j];
            if (Math.abs(U[i][j]) < eps) U[i][j] = 0;
          }
          if (stepsLog.length < 8) {
            stepsLog.push(`Eliminasi: R${i + 1} ← R${i + 1} − (${factor.toFixed(3)})·R${pivotRow + 1}`);
          }
        }
      }

      pivotRow += 1;
    }

    return {
      refMatrix: U,
      rank: pivotRow,
      swaps,
      stepsLog
    };
  }

  /** Menghitung Rank matriks A melalui jumlah baris pivot hasil OBE */
  function matrixRankOBE(matrix) {
    return gaussianEliminationOBE(matrix).rank;
  }

  /**
   * Menghitung Determinan matriks persegi M (n x n) menggunakan OBE:
   * det(M) = (-1)^(swaps) * (u_11 * u_22 * ... * u_nn)
   */
  function determinantOBE(squareMatrix) {
    const n = squareMatrix.length;
    if (n === 0 || squareMatrix[0].length !== n) {
      throw new Error("Determinan hanya terdefinisi untuk matriks persegi (n x n).");
    }
    const { refMatrix, swaps } = gaussianEliminationOBE(squareMatrix, 1e-13);
    let diagProd = 1;
    for (let i = 0; i < n; i++) {
      diagProd *= refMatrix[i][i];
    }
    const sign = swaps % 2 === 0 ? 1 : -1;
    const det = sign * diagProd;
    return {
      determinant: Math.abs(det) < 1e-16 ? 0 : det,
      refMatrix,
      swaps
    };
  }

  // ============================================================================
  // 4. NILAI EIGEN & VEKTOR EIGEN (ALGORITMA JACOBI UNTUK PCA 2D)
  // ============================================================================

  /**
   * Algoritma Rotasi Jacobi untuk mencari seluruh nilai eigen & vektor eigen
   * dari matriks simetris nyata S (n x n), seperti matriks kovarians C.
   * Memenuhi persamaan: C * v_k = lambda_k * v_k.
   */
  function jacobiEigenSymmetric(S, maxIter = 200, tol = 1e-12) {
    const n = S.length;
    const D = S.map((row) => row.slice());
    // Matriks vektor eigen V diawali sebagai matriks identitas I_n
    const V = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (__, j) => (i === j ? 1 : 0))
    );

    for (let iter = 0; iter < maxIter; iter++) {
      // Cari elemen di luar diagonal dengan nilai absolut terbesar
      let p = 0;
      let q = 1;
      let maxOff = 0;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const val = Math.abs(D[i][j]);
          if (val > maxOff) {
            maxOff = val;
            p = i;
            q = j;
          }
        }
      }

      if (maxOff < tol) break;

      const app = D[p][p];
      const aqq = D[q][q];
      const apq = D[p][q];

      const tau = (aqq - app) / (2 * apq);
      const t = tau >= 0
        ? 1 / (tau + Math.sqrt(1 + tau * tau))
        : -1 / (-tau + Math.sqrt(1 + tau * tau));
      const c = 1 / Math.sqrt(1 + t * t);
      const s = t * c;

      D[p][p] = app - t * apq;
      D[q][q] = aqq + t * apq;
      D[p][q] = 0;
      D[q][p] = 0;

      for (let k = 0; k < n; k++) {
        if (k !== p && k !== q) {
          const dkp = D[k][p];
          const dkq = D[k][q];
          D[k][p] = c * dkp - s * dkq;
          D[p][k] = D[k][p];
          D[k][q] = s * dkp + c * dkq;
          D[q][k] = D[k][q];
        }
      }

      // Perbarui matriks vektor eigen V
      for (let k = 0; k < n; k++) {
        const vkp = V[k][p];
        const vkq = V[k][q];
        V[k][p] = c * vkp - s * vkq;
        V[k][q] = s * vkp + c * vkq;
      }
    }

    // Ambil nilai eigen dari diagonal D dan urutkan menurun
    const pairs = Array.from({ length: n }, (_, idx) => ({
      value: Math.max(0, D[idx][idx]),
      vector: V.map((row) => row[idx])
    }));
    pairs.sort((a, b) => b.value - a.value);

    // Konsistensi tanda vektor eigen (elemen terbesar bernilai positif)
    pairs.forEach((p) => {
      let maxIdx = 0;
      for (let i = 1; i < p.vector.length; i++) {
        if (Math.abs(p.vector[i]) > Math.abs(p.vector[maxIdx])) maxIdx = i;
      }
      if (p.vector[maxIdx] < 0) {
        p.vector = p.vector.map((v) => -v);
      }
    });

    const eigenvalues = pairs.map((p) => p.value);
    // Susun matriks kolom vektor eigen (n x n)
    const eigenvectors = Array.from({ length: n }, (_, r) =>
      pairs.map((p) => p.vector[r])
    );

    return { eigenvalues, eigenvectors };
  }

  /**
   * Principal Component Analysis (PCA) 2D dari matriks fitur A dan vektor preferensi u
   */
  function computePCA2D(A, userVector) {
    const m = A.length;
    const n = A[0].length;

    // 1. Rata-rata tiap kolom kriteria
    const meanVec = new Array(n).fill(0);
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        meanVec[j] += A[i][j] / m;
      }
    }

    // 2. Matriks terpusat A_c = A - mean
    const Ac = A.map((row) => row.map((val, j) => val - meanVec[j]));

    // 3. Matriks kovarians C = (1 / (m - 1)) * A_c^T * A_c
    const AcT = transpose(Ac);
    const AcTAc = multiplyMatrices(AcT, Ac);
    const denom = Math.max(m - 1, 1);
    const covMatrix = AcTAc.map((row) => row.map((val) => val / denom));

    // 4. Determinan matriks kovarians melalui OBE
    const detInfo = determinantOBE(covMatrix);

    // 5. Dekomposisi Nilai Eigen & Vektor Eigen
    const { eigenvalues, eigenvectors } = jacobiEigenSymmetric(covMatrix);
    const totalVar = eigenvalues.reduce((acc, v) => acc + v, 0);
    const explainedRatio = eigenvalues.map((v) => (totalVar > 0 ? (v / totalVar) * 100 : 0));
    const prodEigenvalues = eigenvalues.reduce((acc, v) => acc * v, 1);

    // 6. Proyeksi ke 2 komponen utama (PC1 & PC2): Z = A_c * [v1, v2]
    const top2Vectors = eigenvectors.map((row) => [row[0], row[1]]);
    const cafeCoords = multiplyMatrices(Ac, top2Vectors);
    const userCentered = [userVector.map((val, j) => val - meanVec[j])];
    const userCoord = multiplyMatrices(userCentered, top2Vectors)[0];

    return {
      meanVec,
      covMatrix,
      detCov: detInfo.determinant,
      covRefMatrix: detInfo.refMatrix,
      prodEigenvalues,
      eigenvalues,
      eigenvectors,
      explainedRatio,
      cafeCoords,
      userCoord,
      loadings: top2Vectors
    };
  }

  // ============================================================================
  // 5. PEMETAAN 5 PERTANYAAN KUIS -> VEKTOR PREFERENSI u & BOBOT w
  // ============================================================================

  function quizAnswersToVectors(answers, criteriaList) {
    const keys = criteriaList.map((c) => c.key);
    const u = {};
    const w = {};
    keys.forEach((k) => {
      u[k] = 3.0;
      w[k] = 1.0;
    });

    const tujuanMap = {
      "Belajar / Nugas": { wifi_kencang: 5, colokan_banyak: 5, suasana_tenang: 5, buka_malam: 3 },
      "WFC / Kerja Laptop": { wifi_kencang: 5, colokan_banyak: 5, suasana_tenang: 5, buka_malam: 4 },
      "Nongkrong Santai": { estetik_nongkrong: 5, buka_malam: 5, suasana_tenang: 3, wifi_kencang: 3 },
      "Diskusi Kelompok": { colokan_banyak: 4, wifi_kencang: 4, suasana_tenang: 4, estetik_nongkrong: 4 }
    };
    const tObj = tujuanMap[answers.tujuan] || {};
    Object.keys(tObj).forEach((k) => {
      u[k] = tObj[k];
      w[k] += 0.3;
    });

    const suasanaMap = {
      "Tenang & Kondusif": { suasana_tenang: 5, estetik_nongkrong: 4 },
      "Kasual & Lega": { suasana_tenang: 3, estetik_nongkrong: 5 },
      "Modern & Estetik": { estetik_nongkrong: 5, suasana_tenang: 4 }
    };
    const sObj = suasanaMap[answers.suasana] || {};
    Object.keys(sObj).forEach((k) => {
      u[k] = sObj[k];
      w[k] += 0.25;
    });

    const budgetMap = {
      "Ramah Mahasiswa": [5.0, 1.45],
      "Menengah": [4.0, 1.0],
      "Fleksibel": [3.0, 0.8]
    };
    const [bVal, bWeight] = budgetMap[answers.budget] || [4.0, 1.0];
    u.harga_terjangkau = bVal;
    w.harga_terjangkau = bWeight;

    const jarakMap = {
      "Area Rumbai (Dekat PCR)": [5.0, 1.85],
      "Pusat Kota Pekanbaru": [2.0, 1.65],
      "Seluruh Pekanbaru & Rumbai": [3.5, 0.65]
    };
    const [jVal, jWeight] = jarakMap[answers.jarak] || [3.5, 0.8];
    u.dekat_pcr = jVal;
    w.dekat_pcr = jWeight;

    const fasilitasMap = {
      "Wi-Fi Cepat": "wifi_kencang",
      "Stopkontak Memadai": "colokan_banyak",
      "Buka Malam / 24 Jam": "buka_malam"
    };
    const prioKey = fasilitasMap[answers.fasilitas];
    if (prioKey) {
      u[prioKey] = 5.0;
      w[prioKey] = Math.max(w[prioKey], 1.6);
    }

    return {
      uVec: keys.map((k) => u[k]),
      wVec: keys.map((k) => Number(w[k].toFixed(4)))
    };
  }

  // ============================================================================
  // 6. PIPELINE REKOMENDASI UTAMA & PERBANDINGAN 2 KAFE
  // ============================================================================

  function buildFriendlyTags(cafe, criteriaList) {
    const scored = criteriaList
      .filter((c) => Number(cafe[c.key]) >= 4)
      .sort((a, b) => Number(cafe[b.key]) - Number(cafe[a.key]));
    const picked = scored.slice(0, 4).map((c) => c.badge);
    if (picked.length === 0) {
      const best = criteriaList.slice().sort((a, b) => Number(cafe[b.key]) - Number(cafe[a.key]))[0];
      picked.push(best.badge);
    }
    return picked;
  }

  function computeTikumRecommendations(cafes, criteriaList, answers) {
    const A = buildFeatureMatrix(cafes, criteriaList);
    const m = A.length;
    const n = A[0].length;

    const { uVec, wVec } = quizAnswersToVectors(answers, criteriaList);

    // Perkalian matriks diagonal bobot: B = A * diag(w) dan u_w = diag(w) * u
    const Wdiag = diagMatrix(wVec);
    const B = multiplyMatrices(A, Wdiag);
    const uWeighted = multiplyMatrixVector(Wdiag, uVec);

    // Normalisasi L2
    const Ahat = l2NormalizeRows(B);
    const uNorm = euclideanNorm(uWeighted);
    const uHat = normalizeVectorL2(uWeighted);

    // Matriks kemiripan antarkafe: S = A_hat * A_hat^T
    const similarityMatrix = multiplyMatrices(Ahat, transpose(Ahat));

    // OBE pada matriks A untuk Rank & contoh eselon baris
    const obeA = gaussianEliminationOBE(A);

    // PCA 2D pada matriks fitur A
    const pca = computePCA2D(A, uVec);

    // Hitung metrik ruang vektor tiap kafe
    const ranked = cafes.map((cafe, i) => {
      const bi = B[i];
      const { dot, normA, cosSim, angleDeg } = cosineMetrics(bi, uWeighted);
      const dist = euclideanDistance(bi, uWeighted);
      const matchPct = Math.max(0, cosSim) * 100;

      // Cari 2 kriteria dengan kontribusi hasil kali tertinggi
      const contribs = criteriaList.map((c, j) => ({
        label: c.label,
        val: bi[j] * uWeighted[j]
      }));
      contribs.sort((x, y) => y.val - x.val);
      const topReasons = `${contribs[0].label} & ${contribs[1].label}`;

      const lokasiTxt =
        cafe.wilayah === "Rumbai"
          ? `berlokasi strategis di kawasan Rumbai (${cafe.area}) dekat kampus PCR`
          : `berlokasi di kawasan populer ${cafe.area}, Pekanbaru Kota`;

      const friendlyReason = `Direkomendasikan karena menonjol pada aspek ${topReasons.toLowerCase()}, serta ${lokasiTxt}.`;

      return {
        ...cafe,
        originalIndex: i,
        tags: buildFriendlyTags(cafe, criteriaList),
        dotProduct: dot,
        normaKafe: normA,
        cosineSim: cosSim,
        angleDeg,
        euclideanDist: dist,
        matchPct,
        matchRounded: Math.round(matchPct),
        topReasons,
        friendlyReason
      };
    });

    ranked.sort((a, b) => b.matchPct - a.matchPct);
    ranked.forEach((item, idx) => {
      item.ranking = idx + 1;
    });

    return {
      answers,
      top3: ranked.slice(0, 3),
      allRanked: ranked,
      math: {
        m,
        n,
        ordo: `${m} × ${n}`,
        rankA: obeA.rank,
        obeRefA: obeA.refMatrix,
        obeStepsA: obeA.stepsLog,
        A,
        Wdiag,
        B,
        Ahat,
        u: uVec,
        w: wVec,
        uWeighted,
        uNorm,
        uHat,
        similarityMatrix,
        pca
      }
    };
  }

  function compareTwoCafes(cafes, criteriaList, nameA, nameB) {
    const cafeA = cafes.find((c) => c.nama_kafe === nameA) || cafes[0];
    const cafeB = cafes.find((c) => c.nama_kafe === nameB) || cafes[1] || cafes[0];
    const va = criteriaList.map((c) => Number(cafeA[c.key]));
    const vb = criteriaList.map((c) => Number(cafeB[c.key]));
    const { dot, normA, normB, cosSim, angleDeg } = cosineMetrics(va, vb);
    const dist = euclideanDistance(va, vb);

    return {
      cafeA: cafeA.nama_kafe,
      cafeB: cafeB.nama_kafe,
      va,
      vb,
      dot,
      normA,
      normB,
      cosSim,
      similarityPct: Math.max(0, cosSim) * 100,
      angleDeg,
      euclideanDist: dist
    };
  }

  global.TikumMatrixEngine = {
    buildFeatureMatrix,
    transpose,
    diagMatrix,
    multiplyMatrices,
    dotProduct,
    euclideanNorm,
    normalizeVectorL2,
    l2NormalizeRows,
    euclideanDistance,
    cosineMetrics,
    gaussianEliminationOBE,
    matrixRankOBE,
    determinantOBE,
    jacobiEigenSymmetric,
    computePCA2D,
    quizAnswersToVectors,
    buildFriendlyTags,
    computeTikumRecommendations,
    compareTwoCafes
  };
})(typeof window !== "undefined" ? window : globalThis);
