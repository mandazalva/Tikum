/**
 * js/app.js
 * Pengendali Antarmuka Pengguna (Clean Minimalist UI + Interactive Leaflet Map + Mobile Bottom Nav)
 * untuk Website "Tikum (Titik Kumpul)":
 * - Direktori 12 coffee shop populer di Pekanbaru Kota & Rumbai + Peta Interaktif Leaflet OpenStreetMap
 * - Perhitungan jarak geografis (Haversine km) dari titik acuan Kampus PCR
 * - Navigasi bawah mobile (Bottom Navigation Bar) responsif
 * - Kuis 5 pertanyaan -> Spotlight #1 + Alternatif #2 & #3
 * - Halaman Analisis & Perhitungan Aljabar Matriks + Peta 2D Ruang Vektor (PCA Canvas)
 */

(function () {
  "use strict";

  const CAFES = window.TIKUM_CAFES;
  const CRITERIA = window.TIKUM_CRITERIA;
  const QUIZ = window.TIKUM_QUIZ;
  const PCR_LANDMARK = window.TIKUM_LANDMARK_PCR;
  const Engine = window.TikumMatrixEngine;

  const state = {
    currentView: "beranda",
    quizStep: 0,
    answers: {
      tujuan: "Belajar / Nugas",
      suasana: "Tenang & Kondusif",
      budget: "Ramah Mahasiswa",
      jarak: "Area Rumbai (Dekat PCR)",
      fasilitas: "Wi-Fi Cepat"
    },
    activeFilter: "all",
    searchQuery: "",
    mobileDirMode: "list",
    activeMatrixTab: "raw",
    lastResult: null,
    toastTimer: null,
    map: null,
    markersLayer: null,
    markersByName: {},
    pendingFocusCafe: null
  };

  // ================= JARAK GEOGRAFIS HAVERSINE DARI KAMPUS PCR =================
  function computeDistanceKmFromPCR(cafe) {
    if (!PCR_LANDMARK || !Number.isFinite(cafe.lat) || !Number.isFinite(cafe.lng)) return null;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(cafe.lat - PCR_LANDMARK.lat);
    const dLng = toRad(cafe.lng - PCR_LANDMARK.lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(PCR_LANDMARK.lat)) *
        Math.cos(toRad(cafe.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function formatKm(km) {
    if (km === null) return "";
    return `${km.toFixed(1).replace(".", ",")} km dari PCR`;
  }

  // ================= TOAST & SALIN LOKASI =================
  function showToast(message) {
    const box = document.getElementById("toastBox");
    if (!box) return;
    box.textContent = message;
    box.classList.add("show");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      box.classList.remove("show");
    }, 2600);
  }

  function getMapsUrl(cafe) {
    const q = encodeURIComponent(cafe.maps_query || `${cafe.nama_kafe} Pekanbaru`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  function buildShareText(cafe) {
    const matchInfo = cafe.matchRounded ? ` (${cafe.matchRounded}% sesuai preferensi)` : "";
    return (
      `Rekomendasi Tikum: ${cafe.nama_kafe}${matchInfo}\n` +
      `Alamat: ${cafe.alamat_singkat}\n` +
      `Google Maps: ${getMapsUrl(cafe)}`
    );
  }

  async function copyShareInvite(cafeName) {
    const sourceList = state.lastResult ? state.lastResult.allRanked : CAFES;
    const cafe = sourceList.find((c) => c.nama_kafe === cafeName) || CAFES.find((c) => c.nama_kafe === cafeName);
    if (!cafe) return;
    const text = buildShareText(cafe);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Informasi lokasi ${cafe.nama_kafe} berhasil disalin.`);
    } catch (_) {
      showToast(`Lokasi ${cafe.nama_kafe} siap dibagikan.`);
    }
  }

  // ================= NAVIGASI (DESKTOP TOP NAV + MOBILE BOTTOM NAV) =================
  function switchView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-link, .m-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "daftar") {
      ensureLeafletMap();
      setTimeout(() => {
        if (state.map) {
          state.map.invalidateSize();
          if (state.pendingFocusCafe) {
            const targetName = state.pendingFocusCafe;
            state.pendingFocusCafe = null;
            focusCafeOnMap(targetName);
          }
        }
      }, 90);
    }

    if (viewName === "matriks") {
      recalculate(false);
      renderMathView();
    }
  }

  function setMobileDirectoryMode(mode) {
    state.mobileDirMode = mode;
    const wrap = document.getElementById("directorySplitWrap");
    if (wrap) wrap.dataset.mobileMode = mode;
    document.querySelectorAll("#mobileDirectoryToggle .m-toggle-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.dirMode === mode);
    });
    if (mode === "map") {
      ensureLeafletMap();
      setTimeout(() => {
        if (state.map) state.map.invalidateSize();
      }, 80);
    }
  }

  function openCafeInInteractiveMap(cafeName) {
    // Pastikan filter tidak menyembunyikan kafe yang ingin dilihat
    state.activeFilter = "all";
    state.searchQuery = "";
    const searchInput = document.getElementById("cafeSearchInput");
    if (searchInput) searchInput.value = "";
    document.querySelectorAll("#cafeFilterPills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === "all");
    });

    if (window.innerWidth <= 768) {
      setMobileDirectoryMode("map");
    }

    state.pendingFocusCafe = cafeName;
    renderDirectoryGrid();
    switchView("daftar");
  }

  function bindGlobalActions() {
    document.body.addEventListener("click", (e) => {
      const navTrigger = e.target.closest("[data-nav]");
      if (navTrigger) {
        e.preventDefault();
        switchView(navTrigger.dataset.nav);
        return;
      }

      const mapFocusTrigger = e.target.closest("[data-focus-map]");
      if (mapFocusTrigger) {
        e.preventDefault();
        openCafeInInteractiveMap(mapFocusTrigger.dataset.focusMap);
        return;
      }

      const shareTrigger = e.target.closest("[data-share-cafe]");
      if (shareTrigger) {
        e.preventDefault();
        copyShareInvite(shareTrigger.dataset.shareCafe);
      }
    });

    document.getElementById("mobileDirectoryToggle").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dir-mode]");
      if (!btn) return;
      setMobileDirectoryMode(btn.dataset.dirMode);
    });

    document.getElementById("resetMapBoundsBtn").addEventListener("click", () => {
      fitMapToCurrentMarkers();
    });
  }

  // ================= PETA INTERAKTIF LEAFLET + OPENSTREETMAP =================
  function ensureLeafletMap() {
    if (state.map || !window.L) return;
    const container = document.getElementById("tikumLeafletMap");
    if (!container) return;

    state.map = window.L.map(container, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([0.535, 101.438], 12);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(state.map);

    state.markersLayer = window.L.layerGroup().addTo(state.map);
    updateMapMarkers(getFilteredCafes());
  }

  function updateMapMarkers(cafesToShow) {
    const countLabel = document.getElementById("mapCounterText");
    if (countLabel) {
      countLabel.textContent = `Menampilkan ${cafesToShow.length} dari ${CAFES.length} coffee shop`;
    }

    if (!state.map || !state.markersLayer || !window.L) return;

    state.markersLayer.clearLayers();
    state.markersByName = {};

    // Pin Titik Acuan Kampus PCR
    if (PCR_LANDMARK) {
      const pcrIcon = window.L.divIcon({
        className: "tikum-pin-wrap",
        html: `<div class="tikum-pin-pcr">PCR</div>`,
        iconSize: [46, 26],
        iconAnchor: [23, 13]
      });

      const pcrMarker = window.L.marker([PCR_LANDMARK.lat, PCR_LANDMARK.lng], {
        icon: pcrIcon,
        zIndexOffset: 900
      });

      pcrMarker.bindPopup(
        `<div class="map-popup-region">Titik Acuan Kampus</div>` +
          `<div class="map-popup-title">${PCR_LANDMARK.nama}</div>` +
          `<div class="map-popup-addr">${PCR_LANDMARK.alamat}</div>`,
        {
          autoPanPaddingTopLeft: [24, 65],
          autoPanPaddingBottomRight: [24, 40],
          maxWidth: 250
        }
      );
      state.markersLayer.addLayer(pcrMarker);
    }

    // Pin Bernomor untuk Coffee Shop
    cafesToShow.forEach((cafe, idx) => {
      if (!Number.isFinite(cafe.lat) || !Number.isFinite(cafe.lng)) return;
      const distTxt = formatKm(computeDistanceKmFromPCR(cafe));
      const mapsUrl = getMapsUrl(cafe);

      const pinIcon = window.L.divIcon({
        className: "tikum-pin-wrap",
        html: `<div class="tikum-pin" data-pin-cafe="${cafe.nama_kafe}">${idx + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = window.L.marker([cafe.lat, cafe.lng], { icon: pinIcon });
      marker.bindPopup(
        `<div class="map-popup-region">${cafe.wilayah} • ${cafe.area}</div>` +
          `<div class="map-popup-title">${idx + 1}. ${cafe.nama_kafe}</div>` +
          `<div class="map-popup-addr">${cafe.alamat_singkat}</div>` +
          `<div class="map-popup-dist">${distTxt}</div>` +
          `<a class="map-popup-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Buka Navigasi Google Maps ↗</a>`,
        {
          // Mencegah popup terpotong tepi atas bingkai peta di mobile maupun desktop
          autoPanPaddingTopLeft: [24, 72],
          autoPanPaddingBottomRight: [24, 44],
          maxWidth: 260
        }
      );

      marker.on("click", () => {
        highlightDirectoryCard(cafe.nama_kafe);
      });

      state.markersLayer.addLayer(marker);
      state.markersByName[cafe.nama_kafe] = marker;
    });

    if (!state.pendingFocusCafe) {
      fitMapToCurrentMarkers(cafesToShow);
    }
  }

  function fitMapToCurrentMarkers(list) {
    if (!state.map || !window.L) return;
    const cafes = list || getFilteredCafes();
    const coords = cafes
      .filter((c) => Number.isFinite(c.lat) && Number.isFinite(c.lng))
      .map((c) => [c.lat, c.lng]);

    if (PCR_LANDMARK) {
      coords.push([PCR_LANDMARK.lat, PCR_LANDMARK.lng]);
    }
    if (coords.length === 0) return;

    const bounds = window.L.latLngBounds(coords);
    state.map.fitBounds(bounds, { padding: [38, 38], maxZoom: 14 });
  }

  function focusCafeOnMap(cafeName) {
    ensureLeafletMap();
    const cafe = CAFES.find((c) => c.nama_kafe === cafeName);
    const marker = state.markersByName[cafeName];
    if (!state.map || !cafe || !marker) return;

    state.map.setView([cafe.lat, cafe.lng], 15, { animate: true });
    setTimeout(() => {
      marker.openPopup();
      highlightDirectoryCard(cafeName);
    }, 220);
  }

  function highlightDirectoryCard(cafeName) {
    document.querySelectorAll("#allCafesGrid .cafe-card").forEach((card) => {
      card.classList.toggle("highlighted-pin", card.dataset.cardCafe === cafeName);
    });
  }

  // ================= KOMPONEN KARTU COFFEE SHOP =================
  function createMediaCafeCardHTML(cafe, isRunnerUp, indexNumber) {
    const rank = cafe.ranking || 0;
    const numPrefix = typeof indexNumber === "number" ? `${indexNumber}. ` : "";
    const leftBadge = isRunnerUp
      ? `<span class="cover-badge-left">Rekomendasi #${rank}</span>`
      : `<span class="cover-badge-left">${cafe.wilayah}</span>`;
    const rightBadge = isRunnerUp
      ? `<span class="cover-badge-right match">${cafe.matchRounded}% Sesuai</span>`
      : `<span class="cover-badge-right">${cafe.area}</span>`;

    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 3);
    const tagsHTML = tags.map((t) => `<span class="feature-tag">${t}</span>`).join("");
    const mapsUrl = getMapsUrl(cafe);
    const distTxt = formatKm(computeDistanceKmFromPCR(cafe));

    return `
      <article class="cafe-card" data-card-cafe="${cafe.nama_kafe}">
        <div class="cafe-cover">
          ${
            cafe.cover_img
              ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" loading="lazy" onerror="this.style.display='none'" />`
              : ""
          }
          ${leftBadge}
          ${rightBadge}
        </div>

        <div class="cafe-body">
          <div>
            <div class="cafe-meta-line">
              <span>${cafe.kategori_utama}</span>
              <span class="cafe-distance-chip">${distTxt}</span>
            </div>
            <h3>${numPrefix}${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>
            ${isRunnerUp && cafe.friendlyReason ? `<div class="cafe-reason">${cafe.friendlyReason}</div>` : ""}
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tagsHTML}</div>
          </div>

          <div class="card-actions">
            <button type="button" class="card-action-btn primary-soft" data-focus-map="${cafe.nama_kafe}">
              Lihat di Peta
            </button>
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="card-action-btn">
              Google Maps
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function createSpotlightRank1HTML(cafe) {
    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 4);
    const tagsHTML = tags.map((t) => `<span class="feature-tag">${t}</span>`).join("");
    const mapsUrl = getMapsUrl(cafe);
    const distTxt = formatKm(computeDistanceKmFromPCR(cafe));

    return `
      <article class="spotlight-card">
        <div class="spotlight-media">
          ${
            cafe.cover_img
              ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" onerror="this.style.display='none'" />`
              : ""
          }
          <span class="spotlight-rank-tag">Rekomendasi Utama #1 • ${cafe.wilayah}</span>
        </div>

        <div class="spotlight-content">
          <div>
            <div class="spotlight-match-row">
              <span class="spotlight-score-pill">${cafe.matchRounded}% Sesuai</span>
              <span class="spotlight-cat">${cafe.kategori_utama} • ${distTxt}</span>
            </div>

            <h3>${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>

            <div class="match-meter">
              <div class="match-meter-fill" style="width: ${Math.min(100, cafe.matchRounded)}%"></div>
            </div>

            <div class="cafe-reason">${cafe.friendlyReason}</div>
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tagsHTML}</div>
          </div>

          <div class="spotlight-actions">
            <button type="button" class="btn btn-primary btn-sm" data-focus-map="${cafe.nama_kafe}">
              Lihat Titik di Peta
            </button>
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              Buka Google Maps
            </a>
            <button type="button" class="btn btn-outline btn-sm" data-share-cafe="${cafe.nama_kafe}">
              Salin Lokasi
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // ================= BERANDA & DIREKTORI =================
  function renderFeaturedHome() {
    const featuredNames = [
      "Tanakala Coffee",
      "Lacof Coffee",
      "Monocsky",
      "Pairing Coffee",
      "Kedai Terang Bintang",
      "Decaf Coffee"
    ];
    const items = featuredNames
      .map((name) => CAFES.find((c) => c.nama_kafe === name))
      .filter(Boolean);
    document.getElementById("homeFeaturedGrid").innerHTML = items
      .map((c) => createMediaCafeCardHTML(c, false))
      .join("");
  }

  function getFilteredCafes() {
    const q = state.searchQuery.trim().toLowerCase();
    return CAFES.filter((c) => {
      const matchText =
        !q ||
        c.nama_kafe.toLowerCase().includes(q) ||
        c.wilayah.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q) ||
        c.alamat_singkat.toLowerCase().includes(q) ||
        c.catatan.toLowerCase().includes(q);
      if (!matchText) return false;

      if (state.activeFilter === "rumbai") return c.wilayah === "Rumbai";
      if (state.activeFilter === "kota") return c.wilayah === "Pekanbaru Kota";
      if (state.activeFilter === "nugas") return c.wifi_kencang >= 4 && c.suasana_tenang >= 4;
      if (state.activeFilter === "malam") return c.buka_malam >= 5;
      return true;
    });
  }

  function renderDirectoryGrid() {
    const filtered = getFilteredCafes();
    const grid = document.getElementById("allCafesGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<p>Tidak ditemukan coffee shop yang sesuai dengan pencarian tersebut.</p>`;
    } else {
      grid.innerHTML = filtered.map((c, idx) => createMediaCafeCardHTML(c, false, idx + 1)).join("");
    }
    updateMapMarkers(filtered);
  }

  function bindDirectoryEvents() {
    document.getElementById("cafeSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderDirectoryGrid();
    });

    document.getElementById("cafeFilterPills").addEventListener("click", (e) => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      document.querySelectorAll("#cafeFilterPills .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeFilter = pill.dataset.filter;
      renderDirectoryGrid();
    });
  }

  // ================= KUIS 5 PERTANYAAN =================
  function renderStepBubbles() {
    const container = document.getElementById("quizStepBubbles");
    container.innerHTML = QUIZ.map((q, idx) => {
      const isCurrent = idx === state.quizStep;
      const isDone = idx < state.quizStep;
      const cls = isCurrent ? "step-bubble current" : isDone ? "step-bubble done" : "step-bubble";
      const badgeTxt = isDone ? "✓" : idx + 1;
      return `
        <button type="button" class="${cls}" data-step-jump="${idx}">
          <span class="step-bubble-num">${badgeTxt}</span>
          <span class="step-bubble-text">${q.shortStep}</span>
        </button>
      `;
    }).join("");
  }

  function renderQuizStep() {
    const step = state.quizStep;
    const q = QUIZ[step];
    const pct = ((step + 1) / QUIZ.length) * 100;

    document.getElementById("quizWizard").classList.remove("hidden");
    document.getElementById("quizLoadingBox").classList.add("hidden");
    document.getElementById("quizResultArea").classList.add("hidden");

    document.getElementById("quizStepText").textContent = `Langkah ${step + 1} dari ${QUIZ.length}`;
    document.getElementById("quizProgressFill").style.width = `${pct}%`;
    document.getElementById("quizQuestionTitle").textContent = q.title;
    document.getElementById("quizQuestionSub").textContent = q.sub;

    renderStepBubbles();

    const currentVal = state.answers[q.key];
    document.getElementById("quizOptionsGrid").innerHTML = q.options
      .map(
        (opt) => `
        <button type="button" class="option-card ${currentVal === opt.value ? "selected" : ""}" data-val="${opt.value}">
          <span class="option-content">
            <span class="option-title">${opt.label}</span>
            <span class="option-desc">${opt.desc}</span>
          </span>
          <span class="option-check" aria-hidden="true">✓</span>
        </button>
      `
      )
      .join("");

    document.getElementById("quizBackBtn").disabled = step === 0;
    document.getElementById("quizNextBtn").textContent =
      step === QUIZ.length - 1 ? "Lihat Rekomendasi" : "Selanjutnya";
  }

  function recalculate(withLoaderAnimation) {
    state.lastResult = Engine.computeTikumRecommendations(CAFES, CRITERIA, { ...state.answers });
    if (!withLoaderAnimation) return;

    document.getElementById("quizWizard").classList.add("hidden");
    document.getElementById("quizResultArea").classList.add("hidden");
    const loader = document.getElementById("quizLoadingBox");
    loader.classList.remove("hidden");

    setTimeout(() => {
      loader.classList.add("hidden");
      renderQuizResults();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 340);
  }

  function renderQuizResults() {
    const res = state.lastResult;
    document.getElementById("quizResultArea").classList.remove("hidden");

    const ans = res.answers;
    document.getElementById("resultChoiceChips").innerHTML = [
      ans.tujuan,
      ans.suasana,
      ans.budget,
      ans.jarak,
      ans.fasilitas
    ]
      .map((txt) => `<span class="choice-chip">${txt}</span>`)
      .join("");

    const [rank1, rank2, rank3] = res.top3;
    document.getElementById("spotlightRank1Container").innerHTML = rank1
      ? createSpotlightRank1HTML(rank1)
      : "";
    document.getElementById("runnersUpContainer").innerHTML = [rank2, rank3]
      .filter(Boolean)
      .map((c) => createMediaCafeCardHTML(c, true))
      .join("");
  }

  function bindQuizEvents() {
    document.getElementById("quizOptionsGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".option-card");
      if (!card) return;

      const q = QUIZ[state.quizStep];
      state.answers[q.key] = card.dataset.val;
      document.querySelectorAll("#quizOptionsGrid .option-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");

      setTimeout(() => {
        if (state.quizStep < QUIZ.length - 1) {
          state.quizStep += 1;
          renderQuizStep();
        } else {
          recalculate(true);
        }
      }, 170);
    });

    document.getElementById("quizStepBubbles").addEventListener("click", (e) => {
      const bubble = e.target.closest("[data-step-jump]");
      if (!bubble) return;
      state.quizStep = Number(bubble.dataset.stepJump);
      renderQuizStep();
    });

    document.getElementById("quizBackBtn").addEventListener("click", () => {
      if (state.quizStep > 0) {
        state.quizStep -= 1;
        renderQuizStep();
      }
    });

    document.getElementById("quizNextBtn").addEventListener("click", () => {
      if (state.quizStep < QUIZ.length - 1) {
        state.quizStep += 1;
        renderQuizStep();
      } else {
        recalculate(true);
      }
    });

    document.getElementById("quizResetTopBtn").addEventListener("click", () => {
      state.quizStep = 0;
      renderQuizStep();
    });

    document.getElementById("retakeQuizBtn").addEventListener("click", () => {
      state.quizStep = 0;
      renderQuizStep();
    });
  }

  // ================= HALAMAN ANALISIS MATRIKS =================
  function renderKatexIfReady() {
    if (!window.katex) return;
    document.querySelectorAll(".katex-inline").forEach((el) => {
      window.katex.render(el.dataset.tex, el, { throwOnError: false, displayMode: false });
    });
    document.querySelectorAll(".katex-block").forEach((el) => {
      window.katex.render(el.dataset.tex, el, { throwOnError: false, displayMode: true });
    });
  }

  function renderMatrixTableA() {
    if (!state.lastResult) return;
    const math = state.lastResult.math;
    const tab = state.activeMatrixTab;

    let matrixData = math.A;
    let decimals = 0;
    if (tab === "weighted") {
      matrixData = math.B;
      decimals = 2;
    } else if (tab === "norm") {
      matrixData = math.Ahat;
      decimals = 4;
    } else if (tab === "obe") {
      matrixData = math.obeRefA;
      decimals = 3;
    }

    let html = `<table class="data-table"><thead><tr><th>${tab === "obe" ? "Baris Eselon" : "Coffee Shop"}</th>`;
    CRITERIA.forEach((c) => {
      html += `<th>${c.label}</th>`;
    });
    html += `</tr></thead><tbody>`;

    matrixData.forEach((row, idx) => {
      const rowLabel = tab === "obe" ? `Baris REF R${idx + 1}` : CAFES[idx].nama_kafe;
      const isPivotRow = tab === "obe" && idx < math.rankA;
      html += `<tr class="${isPivotRow ? "highlight-row" : ""}"><td class="left"><strong>${rowLabel}</strong></td>`;
      row.forEach((val) => {
        html += `<td>${Number(val).toFixed(decimals)}</td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table>`;
    document.getElementById("tableMatrixA").innerHTML = html;

    const obeBox = document.getElementById("obeStepsBox");
    if (tab === "obe") {
      obeBox.classList.remove("hidden");
      obeBox.innerHTML =
        `<strong>Cuplikan Langkah Operasi Baris Elementer (OBE):</strong><br>` +
        math.obeStepsA.map((s, i) => `${i + 1}. ${s}`).join(" &nbsp;•&nbsp; ") +
        `<br><em>Terdapat ${math.rankA} baris bukan-nol (pivot) pada matriks eselon baris, sehingga terbukti <strong>Rank(A) = ${math.rankA}</strong>.</em>`;
    } else {
      obeBox.classList.add("hidden");
    }
  }

  function drawPcaCanvas(math, rankedList) {
    const canvas = document.getElementById("pcaCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const pca = math.pca;
    const rankByIdx = {};
    rankedList.forEach((r) => {
      rankByIdx[r.originalIndex] = r.ranking;
    });

    const pts = pca.cafeCoords.map((coord, idx) => ({
      name: CAFES[idx].nama_kafe,
      pc1: coord[0],
      pc2: coord[1],
      ranking: rankByIdx[idx] || idx + 1
    }));
    const userPt = { pc1: pca.userCoord[0], pc2: pca.userCoord[1] };

    const allX = [...pts.map((p) => p.pc1), userPt.pc1];
    const allY = [...pts.map((p) => p.pc2), userPt.pc2];
    const pad = 56;
    const minX = Math.min(...allX) - 0.65;
    const maxX = Math.max(...allX) + 0.65;
    const minY = Math.min(...allY) - 0.65;
    const maxY = Math.max(...allY) + 0.65;

    const toX = (x) => pad + ((x - minX) / (maxX - minX || 1)) * (W - pad * 2);
    const toY = (y) => H - pad - ((y - minY) / (maxY - minY || 1)) * (H - pad * 2);

    ctx.strokeStyle = "#EFEFED";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const gx = pad + ((W - pad * 2) * i) / 5;
      const gy = pad + ((H - pad * 2) * i) / 5;
      ctx.beginPath(); ctx.moveTo(gx, pad); ctx.lineTo(gx, H - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(W - pad, gy); ctx.stroke();
    }

    const zeroX = toX(0);
    const zeroY = toY(0);
    ctx.strokeStyle = "#D4D4D0";
    ctx.setLineDash([4, 4]);
    if (zeroX >= pad && zeroX <= W - pad) {
      ctx.beginPath(); ctx.moveTo(zeroX, pad); ctx.lineTo(zeroX, H - pad); ctx.stroke();
    }
    if (zeroY >= pad && zeroY <= H - pad) {
      ctx.beginPath(); ctx.moveTo(pad, zeroY); ctx.lineTo(W - pad, zeroY); ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.fillStyle = "#52525B";
    ctx.font = "600 12px 'Inter', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`PC1 (${pca.explainedRatio[0].toFixed(2)}% variansi)`, W / 2, H - 14);
    ctx.save();
    ctx.translate(16, H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`PC2 (${pca.explainedRatio[1].toFixed(2)}% variansi)`, 0, 0);
    ctx.restore();

    pts.forEach((p) => {
      const cx = toX(p.pc1);
      const cy = toY(p.pc2);
      const isTop = p.ranking <= 3;

      ctx.beginPath();
      ctx.arc(cx, cy, isTop ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = isTop ? "#18181B" : "#A1A1AA";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();

      ctx.fillStyle = isTop ? "#18181B" : "#71717A";
      ctx.font = `${isTop ? "600" : "500"} 11px 'Inter', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(p.name, cx, cy - 10);
    });

    const ux = toX(userPt.pc1);
    const uy = toY(userPt.pc2);
    ctx.beginPath();
    ctx.arc(ux, uy, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#DC2626";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();

    ctx.fillStyle = "#B91C1C";
    ctx.font = "600 11.5px 'Inter', sans-serif";
    ctx.fillText("Preferensi Pengguna", ux, uy + 19);
  }

  function renderMathView() {
    if (!state.lastResult) return;
    const { answers, allRanked, math } = state.lastResult;
    const pca = math.pca;

    renderKatexIfReady();

    document.getElementById("mathActiveScenario").textContent =
      `${answers.tujuan} • ${answers.suasana} • ${answers.budget} • ${answers.jarak} • ${answers.fasilitas}`;

    document.getElementById("statOrdo").textContent = math.ordo;
    document.getElementById("statRank").textContent = `${math.rankA} / ${Math.min(math.m, math.n)}`;
    document.getElementById("statNormU").textContent = math.uNorm.toFixed(3);
    document.getElementById("statDetC").textContent = pca.detCov.toExponential(4);
    document.getElementById("statProdEig").textContent = `∏ λ_k = ${pca.prodEigenvalues.toExponential(4)}`;

    let uHtml = `<table class="data-table"><thead><tr><th>Vektor</th>`;
    CRITERIA.forEach((c) => {
      uHtml += `<th>${c.label}</th>`;
    });
    uHtml += `</tr></thead><tbody>`;
    const vecRows = [
      ["u (Preferensi Skala 1–5)", math.u, 2],
      ["w (Bobot Kriteria)", math.w, 2],
      ["u_w = diag(w)·u", math.uWeighted, 2],
      ["û (Vektor Satuan L2)", math.uHat, 4]
    ];
    vecRows.forEach(([label, arr, dec]) => {
      uHtml += `<tr><td class="left"><strong>${label}</strong></td>`;
      arr.forEach((v) => {
        uHtml += `<td>${Number(v).toFixed(dec)}</td>`;
      });
      uHtml += `</tr>`;
    });
    uHtml += `</tbody></table>`;
    document.getElementById("tableUserVectors").innerHTML = uHtml;

    renderMatrixTableA();

    let vHtml = `<table class="data-table"><thead><tr>
      <th>Rank</th><th class="left">Nama Coffee Shop</th>
      <th>bᵢ · u_w (Dot)</th><th>||bᵢ||₂</th><th>cos(θ)</th>
      <th>Sudut θ (°)</th><th>Jarak Euclidean</th><th>Skor (%)</th>
    </tr></thead><tbody>`;
    allRanked.forEach((r) => {
      vHtml += `<tr class="${r.ranking <= 3 ? "highlight-row" : ""}">
        <td>#${r.ranking}</td>
        <td class="left">${r.nama_kafe}</td>
        <td>${r.dotProduct.toFixed(2)}</td>
        <td>${r.normaKafe.toFixed(3)}</td>
        <td>${r.cosineSim.toFixed(4)}</td>
        <td>${r.angleDeg.toFixed(2)}°</td>
        <td>${r.euclideanDist.toFixed(3)}</td>
        <td><strong>${r.matchPct.toFixed(2)}%</strong></td>
      </tr>`;
    });
    vHtml += `</tbody></table>`;
    document.getElementById("tableVectorRanking").innerHTML = vHtml;

    const total2D = pca.explainedRatio[0] + pca.explainedRatio[1];
    document.getElementById("pcaExplainedLabel").textContent =
      `Menjelaskan ${total2D.toFixed(2)}% variansi 7 kriteria`;
    drawPcaCanvas(math, allRanked);

    let eHtml = `<table class="data-table"><thead><tr>
      <th class="left">Komponen</th><th>Nilai Eigen (λ)</th><th>Variansi (%)</th><th>v₁ (PC1)</th><th>v₂ (PC2)</th>
    </tr></thead><tbody>`;
    pca.eigenvalues.forEach((eigVal, idx) => {
      eHtml += `<tr class="${idx < 2 ? "highlight-row" : ""}">
        <td class="left">PC${idx + 1}</td>
        <td>${eigVal.toFixed(4)}</td>
        <td>${pca.explainedRatio[idx].toFixed(2)}%</td>
        <td>${pca.eigenvectors[idx][0].toFixed(3)}</td>
        <td>${pca.eigenvectors[idx][1].toFixed(3)}</td>
      </tr>`;
    });
    eHtml += `</tbody></table>`;
    document.getElementById("tableEigen").innerHTML = eHtml;

    updateCafeComparison();
  }

  // ================= PERBANDINGAN DUA KAFE =================
  function populateCompareSelects() {
    const selA = document.getElementById("cmpCafeA");
    const selB = document.getElementById("cmpCafeB");
    const opts = CAFES.map((c) => `<option value="${c.nama_kafe}">${c.nama_kafe}</option>`).join("");
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    if (CAFES.length > 1) selB.selectedIndex = 1;
    updateCafeComparison();
  }

  function updateCafeComparison() {
    const nameA = document.getElementById("cmpCafeA").value;
    const nameB = document.getElementById("cmpCafeB").value;
    const cmp = Engine.compareTwoCafes(CAFES, CRITERIA, nameA, nameB);

    document.getElementById("compareMetricsBox").innerHTML = `
      <div class="stat-card">
        <span class="stat-label">Kemiripan Arah</span>
        <strong class="stat-val">${cmp.similarityPct.toFixed(1)}%</strong>
        <span class="stat-sub">cos(θ) = ${cmp.cosSim.toFixed(4)}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Sudut Vektor (θ)</span>
        <strong class="stat-val">${cmp.angleDeg.toFixed(2)}°</strong>
        <span class="stat-sub">Makin mendekati 0° makin mirip</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Jarak Euclidean</span>
        <strong class="stat-val">${cmp.euclideanDist.toFixed(3)}</strong>
        <span class="stat-sub">||a − b||₂ di R⁷</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Dot Product (a · b)</span>
        <strong class="stat-val">${cmp.dot.toFixed(1)}</strong>
        <span class="stat-sub">||a||=${cmp.normA.toFixed(2)}, ||b||=${cmp.normB.toFixed(2)}</span>
      </div>
    `;
  }

  function bindMathEvents() {
    document.getElementById("matrixSubTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".sub-tab");
      if (!btn) return;
      document.querySelectorAll("#matrixSubTabs .sub-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeMatrixTab = btn.dataset.matTab;
      renderMatrixTableA();
    });

    document.getElementById("cmpCafeA").addEventListener("change", updateCafeComparison);
    document.getElementById("cmpCafeB").addEventListener("change", updateCafeComparison);
  }

  // ================= INISIALISASI =================
  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalActions();
    bindQuizEvents();
    bindDirectoryEvents();
    bindMathEvents();

    renderFeaturedHome();
    renderDirectoryGrid();
    populateCompareSelects();
    renderQuizStep();
    recalculate(false);
  });

  window.addEventListener("load", () => {
    renderKatexIfReady();
    if (state.currentView === "daftar") {
      ensureLeafletMap();
    }
  });
})();
