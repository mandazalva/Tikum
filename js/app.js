/**
 * js/app.js
 * Pengendali antarmuka website "Tikum (Titik Kumpul)":
 * - Kuis 5 pertanyaan -> 3 rekomendasi (dihitung oleh js/matrixEngine.js di belakang layar)
 * - Peta lokasi 3 rekomendasi pada halaman hasil
 * - Direktori 15 coffee shop dengan pencarian dan filter
 * - Halaman Peta lengkap (Leaflet + OpenStreetMap) dengan daftar terurut jarak dari Kampus PCR
 * - Navigasi atas (desktop) dan navigasi bawah (mobile)
 */

(function () {
  "use strict";

  const CAFES = window.TIKUM_CAFES;
  const CRITERIA = window.TIKUM_CRITERIA;
  const QUIZ = window.TIKUM_QUIZ;
  const PCR = window.TIKUM_LANDMARK_PCR;
  const Engine = window.TikumMatrixEngine;

  const state = {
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
    mapFilter: "all",
    lastResult: null,
    toastTimer: null,
    map: null,
    markersLayer: null,
    markersByName: {},
    pendingFocusCafe: null,
    resultMap: null,
    resultLayer: null
  };

  // ================= UTILITAS =================
  function distanceKmFromPCR(cafe) {
    if (!PCR || !Number.isFinite(cafe.lat) || !Number.isFinite(cafe.lng)) return null;
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(cafe.lat - PCR.lat);
    const dLng = toRad(cafe.lng - PCR.lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(PCR.lat)) * Math.cos(toRad(cafe.lat)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatKm(km) {
    if (km === null) return "";
    return `${km.toFixed(1).replace(".", ",")} km dari PCR`;
  }

  function getMapsUrl(cafe) {
    const q = encodeURIComponent(cafe.maps_query || `${cafe.nama_kafe} Pekanbaru`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  function showToast(message) {
    const box = document.getElementById("toastBox");
    box.textContent = message;
    box.classList.add("show");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => box.classList.remove("show"), 2600);
  }

  async function copyShareInvite(cafeName) {
    const source = state.lastResult ? state.lastResult.allRanked : CAFES;
    const cafe = source.find((c) => c.nama_kafe === cafeName) || CAFES.find((c) => c.nama_kafe === cafeName);
    if (!cafe) return;
    const match = cafe.matchRounded ? ` (${cafe.matchRounded}% sesuai preferensi)` : "";
    const text = `Rekomendasi Tikum: ${cafe.nama_kafe}${match}\nAlamat: ${cafe.alamat_singkat}\nGoogle Maps: ${getMapsUrl(cafe)}`;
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

  function pinIcon(label, isPcr) {
    if (isPcr) {
      return window.L.divIcon({
        className: "tikum-pin-wrap",
        html: `<div class="tikum-pin-pcr">PCR</div>`,
        iconSize: [46, 26],
        iconAnchor: [23, 13]
      });
    }
    return window.L.divIcon({
      className: "tikum-pin-wrap",
      html: `<div class="tikum-pin">${label}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
  }

  function cafePopupHTML(cafe, label) {
    return (
      `<div class="map-popup-region">${cafe.wilayah} • ${cafe.area}</div>` +
      `<div class="map-popup-title">${label ? label + ". " : ""}${cafe.nama_kafe}</div>` +
      `<div class="map-popup-addr">${cafe.alamat_singkat}</div>` +
      `<div class="map-popup-dist">${formatKm(distanceKmFromPCR(cafe))}</div>` +
      `<a class="map-popup-link" href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer">Buka Navigasi Google Maps ↗</a>`
    );
  }

  const POPUP_OPTS = {
    autoPanPaddingTopLeft: [24, 72],
    autoPanPaddingBottomRight: [24, 44],
    maxWidth: 260
  };

  function addPcrMarker(layer) {
    if (!PCR) return;
    const m = window.L.marker([PCR.lat, PCR.lng], { icon: pinIcon("", true), zIndexOffset: 900 });
    m.bindPopup(
      `<div class="map-popup-region">Titik Acuan</div>` +
        `<div class="map-popup-title">${PCR.nama}</div>` +
        `<div class="map-popup-addr">${PCR.alamat}</div>`,
      POPUP_OPTS
    );
    layer.addLayer(m);
  }

  // ================= NAVIGASI =================
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-link, .m-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "peta") {
      ensureMainMap();
      setTimeout(() => {
        if (!state.map) return;
        state.map.invalidateSize();
        if (state.pendingFocusCafe) {
          const name = state.pendingFocusCafe;
          state.pendingFocusCafe = null;
          focusCafeOnMap(name);
        }
      }, 90);
    }

    if (viewName === "cari" && state.resultMap) {
      setTimeout(() => state.resultMap.invalidateSize(), 90);
    }
  }

  function openCafeOnMap(cafeName) {
    state.mapFilter = "all";
    document.querySelectorAll("#mapFilterPills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.mapFilter === "all");
    });
    renderMapView();
    state.pendingFocusCafe = cafeName;
    switchView("peta");
  }

  function bindGlobalActions() {
    document.body.addEventListener("click", (e) => {
      const nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        switchView(nav.dataset.nav);
        return;
      }
      const focus = e.target.closest("[data-focus-map]");
      if (focus) {
        e.preventDefault();
        openCafeOnMap(focus.dataset.focusMap);
        return;
      }
      const share = e.target.closest("[data-share-cafe]");
      if (share) {
        e.preventDefault();
        copyShareInvite(share.dataset.shareCafe);
      }
    });
  }

  // ================= KARTU COFFEE SHOP =================
  function createCafeCardHTML(cafe, isRunnerUp) {
    const leftBadge = isRunnerUp
      ? `<span class="cover-badge-left">Rekomendasi #${cafe.ranking}</span>`
      : `<span class="cover-badge-left">${cafe.wilayah}</span>`;
    const rightBadge = isRunnerUp
      ? `<span class="cover-badge-right match">${cafe.matchRounded}% Sesuai</span>`
      : `<span class="cover-badge-right">${cafe.area}</span>`;
    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 3);

    return `
      <article class="cafe-card">
        <div class="cafe-cover">
          ${cafe.cover_img ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ""}
          ${leftBadge}
          ${rightBadge}
        </div>
        <div class="cafe-body">
          <div>
            <div class="cafe-meta-line">
              <span>${cafe.kategori_utama}</span>
              <span class="cafe-distance-chip">${formatKm(distanceKmFromPCR(cafe))}</span>
            </div>
            <h3>${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>
            ${isRunnerUp && cafe.friendlyReason ? `<div class="cafe-reason">${cafe.friendlyReason}</div>` : ""}
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tags.map((t) => `<span class="feature-tag">${t}</span>`).join("")}</div>
          </div>
          <div class="card-actions">
            <button type="button" class="card-action-btn primary-soft" data-focus-map="${cafe.nama_kafe}">Lihat di Peta</button>
            <a href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer" class="card-action-btn">Google Maps</a>
          </div>
        </div>
      </article>
    `;
  }

  function createSpotlightHTML(cafe) {
    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 4);
    return `
      <article class="spotlight-card">
        <div class="spotlight-media">
          ${cafe.cover_img ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" decoding="async" onerror="this.style.display='none'" />` : ""}
          <span class="spotlight-rank-tag">Rekomendasi Utama #1 • ${cafe.wilayah}</span>
        </div>
        <div class="spotlight-content">
          <div>
            <div class="spotlight-match-row">
              <span class="spotlight-score-pill">${cafe.matchRounded}% Sesuai</span>
              <span class="spotlight-cat">${cafe.kategori_utama} • ${formatKm(distanceKmFromPCR(cafe))}</span>
            </div>
            <h3>${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>
            <div class="match-meter"><div class="match-meter-fill" style="width: ${Math.min(100, cafe.matchRounded)}%"></div></div>
            <div class="cafe-reason">${cafe.friendlyReason}</div>
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tags.map((t) => `<span class="feature-tag">${t}</span>`).join("")}</div>
          </div>
          <div class="spotlight-actions">
            <a href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Buka Google Maps</a>
            <button type="button" class="btn btn-outline btn-sm" data-focus-map="${cafe.nama_kafe}">Lihat di Peta</button>
            <button type="button" class="btn btn-outline btn-sm" data-share-cafe="${cafe.nama_kafe}">Salin Lokasi</button>
          </div>
        </div>
      </article>
    `;
  }

  // ================= BERANDA & DIREKTORI =================
  function renderFeaturedHome() {
    const names = ["Tanakala Coffee", "Lacof Coffee", "Monocsky", "Pairing Coffee", "Kedai Terang Bintang", "Decaf Coffee"];
    document.getElementById("homeFeaturedGrid").innerHTML = names
      .map((n) => CAFES.find((c) => c.nama_kafe === n))
      .filter(Boolean)
      .map((c) => createCafeCardHTML(c, false))
      .join("");
  }

  function matchesFilter(cafe, filter) {
    if (filter === "rumbai") return cafe.wilayah === "Rumbai";
    if (filter === "kota") return cafe.wilayah === "Pekanbaru Kota";
    if (filter === "nugas") return cafe.wifi_kencang >= 4 && cafe.suasana_tenang >= 4;
    if (filter === "malam") return cafe.buka_malam >= 5;
    return true;
  }

  function renderDirectoryGrid() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = CAFES.filter((c) => {
      const text = `${c.nama_kafe} ${c.wilayah} ${c.area} ${c.alamat_singkat} ${c.catatan}`.toLowerCase();
      return (!q || text.includes(q)) && matchesFilter(c, state.activeFilter);
    });
    const grid = document.getElementById("allCafesGrid");
    grid.innerHTML = list.length
      ? list.map((c) => createCafeCardHTML(c, false)).join("")
      : `<p>Tidak ditemukan coffee shop yang sesuai dengan pencarian tersebut.</p>`;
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

  // ================= HALAMAN PETA =================
  function getMapCafes() {
    return CAFES.filter((c) => matchesFilter(c, state.mapFilter))
      .map((c) => ({ cafe: c, km: distanceKmFromPCR(c) }))
      .sort((a, b) => a.km - b.km);
  }

  function renderMapView() {
    const items = getMapCafes();
    document.getElementById("mapCounterText").textContent = `${items.length} coffee shop`;
    document.getElementById("mapListContainer").innerHTML = items
      .map(
        ({ cafe, km }, idx) => `
        <button type="button" class="map-list-item" data-map-item="${cafe.nama_kafe}">
          <span class="map-list-num">${idx + 1}</span>
          <span class="map-list-text">
            <strong>${cafe.nama_kafe}</strong>
            <span>${cafe.area} • ${formatKm(km)}</span>
          </span>
        </button>`
      )
      .join("");
    updateMainMarkers(items);
  }

  function ensureMainMap() {
    if (state.map || !window.L) return;
    state.map = window.L.map("tikumLeafletMap", {
      scrollWheelZoom: true,
      preferCanvas: true,
      fadeAnimation: false
    }).setView([0.535, 101.438], 12);
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(state.map);
    state.markersLayer = window.L.layerGroup().addTo(state.map);
    updateMainMarkers(getMapCafes());
  }

  function updateMainMarkers(items) {
    if (!state.map || !window.L) return;
    state.markersLayer.clearLayers();
    state.markersByName = {};
    addPcrMarker(state.markersLayer);

    items.forEach(({ cafe }, idx) => {
      const marker = window.L.marker([cafe.lat, cafe.lng], { icon: pinIcon(idx + 1) });
      marker.bindPopup(cafePopupHTML(cafe, idx + 1), POPUP_OPTS);
      marker.on("click", () => highlightListItem(cafe.nama_kafe));
      state.markersLayer.addLayer(marker);
      state.markersByName[cafe.nama_kafe] = marker;
    });

    if (!state.pendingFocusCafe) fitMainMap(items);
  }

  function fitMainMap(items) {
    if (!state.map) return;
    const coords = (items || getMapCafes()).map(({ cafe }) => [cafe.lat, cafe.lng]);
    if (PCR) coords.push([PCR.lat, PCR.lng]);
    if (coords.length) state.map.fitBounds(window.L.latLngBounds(coords), { padding: [38, 38], maxZoom: 14 });
  }

  function focusCafeOnMap(cafeName) {
    const cafe = CAFES.find((c) => c.nama_kafe === cafeName);
    const marker = state.markersByName[cafeName];
    if (!state.map || !cafe || !marker) return;
    state.map.setView([cafe.lat, cafe.lng], 15, { animate: true });
    setTimeout(() => marker.openPopup(), 220);
    highlightListItem(cafeName);
    if (window.innerWidth <= 768) {
      document.getElementById("tikumLeafletMap").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function highlightListItem(cafeName) {
    document.querySelectorAll("#mapListContainer .map-list-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.mapItem === cafeName);
    });
  }

  function bindMapEvents() {
    document.getElementById("mapFilterPills").addEventListener("click", (e) => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      document.querySelectorAll("#mapFilterPills .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.mapFilter = pill.dataset.mapFilter;
      renderMapView();
    });
    document.getElementById("mapListContainer").addEventListener("click", (e) => {
      const item = e.target.closest("[data-map-item]");
      if (item) focusCafeOnMap(item.dataset.mapItem);
    });
    document.getElementById("resetMapBoundsBtn").addEventListener("click", () => {
      if (state.map) state.map.closePopup();
      highlightListItem("");
      fitMainMap();
    });
  }

  // ================= PETA HASIL REKOMENDASI =================
  function renderResultMap(top3) {
    if (!window.L) return;
    if (!state.resultMap) {
      state.resultMap = window.L.map("resultLeafletMap", {
        scrollWheelZoom: false,
        preferCanvas: true,
        fadeAnimation: false
      }).setView([0.535, 101.438], 12);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(state.resultMap);
      state.resultLayer = window.L.layerGroup().addTo(state.resultMap);
    }

    state.resultMap.invalidateSize();
    state.resultLayer.clearLayers();
    addPcrMarker(state.resultLayer);

    const coords = PCR ? [[PCR.lat, PCR.lng]] : [];
    top3.forEach((cafe) => {
      const m = window.L.marker([cafe.lat, cafe.lng], { icon: pinIcon(cafe.ranking) });
      m.bindPopup(cafePopupHTML(cafe, cafe.ranking), POPUP_OPTS);
      state.resultLayer.addLayer(m);
      coords.push([cafe.lat, cafe.lng]);
    });
    state.resultMap.fitBounds(window.L.latLngBounds(coords), { padding: [40, 40], maxZoom: 15 });
  }

  // ================= KUIS 5 PERTANYAAN =================
  function renderStepBubbles() {
    document.getElementById("quizStepBubbles").innerHTML = QUIZ.map((q, idx) => {
      const cls = idx === state.quizStep ? "step-bubble current" : idx < state.quizStep ? "step-bubble done" : "step-bubble";
      return `
        <button type="button" class="${cls}" data-step-jump="${idx}">
          <span class="step-bubble-num">${idx < state.quizStep ? "✓" : idx + 1}</span>
          <span class="step-bubble-text">${q.shortStep}</span>
        </button>`;
    }).join("");
  }

  function renderQuizStep() {
    const step = state.quizStep;
    const q = QUIZ[step];
    document.getElementById("quizWizard").classList.remove("hidden");
    document.getElementById("quizLoadingBox").classList.add("hidden");
    document.getElementById("quizResultArea").classList.add("hidden");

    document.getElementById("quizStepText").textContent = `Langkah ${step + 1} dari ${QUIZ.length}`;
    document.getElementById("quizProgressFill").style.width = `${((step + 1) / QUIZ.length) * 100}%`;
    document.getElementById("quizQuestionTitle").textContent = q.title;
    document.getElementById("quizQuestionSub").textContent = q.sub;
    renderStepBubbles();

    const current = state.answers[q.key];
    document.getElementById("quizOptionsGrid").innerHTML = q.options
      .map(
        (opt) => `
        <button type="button" class="option-card ${current === opt.value ? "selected" : ""}" data-val="${opt.value}">
          <span class="option-content">
            <span class="option-title">${opt.label}</span>
            <span class="option-desc">${opt.desc}</span>
          </span>
          <span class="option-check" aria-hidden="true">✓</span>
        </button>`
      )
      .join("");

    document.getElementById("quizBackBtn").disabled = step === 0;
    document.getElementById("quizNextBtn").textContent = step === QUIZ.length - 1 ? "Lihat Rekomendasi" : "Selanjutnya";
  }

  function computeAndShowResults() {
    state.lastResult = Engine.computeTikumRecommendations(CAFES, CRITERIA, { ...state.answers });

    document.getElementById("quizWizard").classList.add("hidden");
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

    const a = res.answers;
    document.getElementById("resultChoiceChips").innerHTML = [a.tujuan, a.suasana, a.budget, a.jarak, a.fasilitas]
      .map((t) => `<span class="choice-chip">${t}</span>`)
      .join("");

    const [r1, r2, r3] = res.top3;
    document.getElementById("spotlightRank1Container").innerHTML = r1 ? createSpotlightHTML(r1) : "";
    document.getElementById("runnersUpContainer").innerHTML = [r2, r3]
      .filter(Boolean)
      .map((c) => createCafeCardHTML(c, true))
      .join("");

    setTimeout(() => renderResultMap(res.top3), 60);
  }

  function goNext() {
    if (state.quizStep < QUIZ.length - 1) {
      state.quizStep += 1;
      renderQuizStep();
    } else {
      computeAndShowResults();
    }
  }

  function bindQuizEvents() {
    document.getElementById("quizOptionsGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".option-card");
      if (!card) return;
      state.answers[QUIZ[state.quizStep].key] = card.dataset.val;
      document.querySelectorAll("#quizOptionsGrid .option-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      setTimeout(goNext, 170);
    });

    document.getElementById("quizStepBubbles").addEventListener("click", (e) => {
      const b = e.target.closest("[data-step-jump]");
      if (!b) return;
      state.quizStep = Number(b.dataset.stepJump);
      renderQuizStep();
    });

    document.getElementById("quizBackBtn").addEventListener("click", () => {
      if (state.quizStep > 0) {
        state.quizStep -= 1;
        renderQuizStep();
      }
    });

    document.getElementById("quizNextBtn").addEventListener("click", goNext);

    const reset = () => {
      state.quizStep = 0;
      renderQuizStep();
    };
    document.getElementById("quizResetTopBtn").addEventListener("click", reset);
    document.getElementById("retakeQuizBtn").addEventListener("click", reset);
  }

  // ================= INISIALISASI =================
  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalActions();
    bindQuizEvents();
    bindDirectoryEvents();
    bindMapEvents();

    renderFeaturedHome();
    renderDirectoryGrid();
    renderMapView();
    renderQuizStep();
  });
})();
