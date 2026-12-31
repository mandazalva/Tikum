/**
 * js/app.js
 * Pengendali antarmuka website "Tikum (Titik Kumpul)":
 * - Kuis 5 pertanyaan -> 3 rekomendasi (dihitung oleh js/matrixEngine.js)
 * - Kartu interaktif -> modal detail (galeri sudut foto, keunggulan, skor, ulasan)
 * - Satu tombol aksi navigasi utama: "Buka di Google Maps"
 * - Filter daerah lengkap (Rumbai, Gobah, Panam, Sukajadi, Senapelan, Tenayan Raya, Marpoyan Damai, Sudirman / Arengka)
 * - Peta interaktif dengan titik acuan dinamis (dropdown, GPS, atau klik langsung di peta)
 */

(function () {
  "use strict";

  const CAFES = window.TIKUM_CAFES;
  const CRITERIA = window.TIKUM_CRITERIA;
  const QUIZ = window.TIKUM_QUIZ;
  const REGIONS = window.TIKUM_REGIONS;
  const REF_POINTS = window.TIKUM_REFERENCE_POINTS;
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
    activeFilter: "Semua",
    searchQuery: "",
    mapFilter: "Semua",
    refPoint: { ...REF_POINTS[0] },
    lastResult: null,
    toastTimer: null,
    map: null,
    markersLayer: null,
    markersByName: {},
    resultMap: null,
    resultLayer: null
  };

  // ================= UTILITAS JARAK (HAVERSINE) =================
  function distanceKmFromRef(cafe, ref) {
    const target = ref || state.refPoint;
    if (!target || !Number.isFinite(cafe.lat) || !Number.isFinite(cafe.lng)) return null;
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(cafe.lat - target.lat);
    const dLng = toRad(cafe.lng - target.lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(target.lat)) * Math.cos(toRad(cafe.lat)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatKm(km) {
    if (km === null) return "";
    return `${km.toFixed(1).replace(".", ",")} km`;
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
    const text = `Rekomendasi Tikum: ${cafe.nama_kafe} (${cafe.kawasan})\nAlamat: ${cafe.alamat_singkat}\nGoogle Maps: ${getMapsUrl(cafe)}`;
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

  // ================= MARKER & POPUP PETA =================
  function pinIcon(label, isRef) {
    if (isRef) {
      return window.L.divIcon({
        className: "tikum-pin-wrap",
        html: `<div class="tikum-pin-ref">${label}</div>`,
        iconSize: [54, 26],
        iconAnchor: [27, 13]
      });
    }
    return window.L.divIcon({
      className: "tikum-pin-wrap",
      html: `<div class="tikum-pin">${label}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
  }

  function addRefMarker(layer) {
    const rp = state.refPoint;
    if (!rp) return;
    const shortLabel = rp.id === "pcr" ? "PCR" : rp.id === "gps" ? "Saya" : "Acuan";
    const m = window.L.marker([rp.lat, rp.lng], { icon: pinIcon(shortLabel, true), zIndexOffset: 900 });
    m.bindPopup(
      `<div class="map-popup-region">Titik Acuan Aktif</div>` +
        `<div class="map-popup-title">${rp.nama}</div>` +
        `<div class="map-popup-addr">${rp.alamat || "Koordinat kustom pilihan pengguna"}</div>`,
      POPUP_OPTS
    );
    layer.addLayer(m);
  }

  const POPUP_OPTS = {
    autoPanPaddingTopLeft: [24, 72],
    autoPanPaddingBottomRight: [24, 44],
    maxWidth: 260
  };

  function cafePopupHTML(cafe, label) {
    const km = formatKm(distanceKmFromRef(cafe));
    return (
      `<div class="map-popup-region">${cafe.kawasan}</div>` +
      `<div class="map-popup-title">${label ? label + ". " : ""}${cafe.nama_kafe}</div>` +
      `<div class="map-popup-addr">${cafe.alamat_singkat}</div>` +
      `<div class="map-popup-dist">${km} dari titik acuan • ★ ${cafe.rating}</div>` +
      `<div class="map-popup-actions">` +
        `<button type="button" class="map-popup-btn" data-open-detail="${cafe.nama_kafe}">Lihat Detail</button>` +
        `<a class="map-popup-link" href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>` +
      `</div>`
    );
  }

  // ================= MODAL DETAIL COFFEE SHOP =================
  function openCafeDetailModal(cafeName) {
    const source = state.lastResult ? state.lastResult.allRanked : CAFES;
    const cafe = source.find((c) => c.nama_kafe === cafeName) || CAFES.find((c) => c.nama_kafe === cafeName);
    if (!cafe) return;

    const gallery = Array.isArray(cafe.gallery) && cafe.gallery.length ? cafe.gallery : [cafe.cover_img];
    const kmTxt = formatKm(distanceKmFromRef(cafe));
    const criteriaBarsHTML = CRITERIA.map((c) => {
      const val = Number(cafe[c.key]);
      const pct = (val / 5) * 100;
      return `
        <div class="detail-score-row">
          <span class="detail-score-label">${c.label}</span>
          <div class="detail-score-track"><div class="detail-score-fill" style="width:${pct}%"></div></div>
          <span class="detail-score-val">${val}/5</span>
        </div>`;
    }).join("");

    const reviewsHTML = (cafe.ulasan || [])
      .map(
        (u) => `
        <div class="review-item">
          <div class="review-head">
            <strong>${u.nama}</strong>
            <span class="review-stars">${"★".repeat(u.nilai)}</span>
          </div>
          <p>${u.teks}</p>
        </div>`
      )
      .join("");

    const thumbsHTML = gallery
      .map(
        (url, idx) => `
        <button type="button" class="modal-thumb ${idx === 0 ? "active" : ""}" data-thumb-src="${url}">
          <img src="${url}" alt="Sudut ${idx + 1} ${cafe.nama_kafe}" loading="lazy" decoding="async" />
        </button>`
      )
      .join("");

    document.getElementById("modalBodyContent").innerHTML = `
      <div class="modal-gallery">
        <div class="modal-main-img-wrap">
          <img id="modalMainImg" src="${gallery[0]}" alt="${cafe.nama_kafe}" decoding="async" />
          <span class="modal-region-pill">${cafe.kawasan}</span>
        </div>
        ${gallery.length > 1 ? `<div class="modal-thumbs">${thumbsHTML}</div>` : ""}
      </div>

      <div class="modal-info">
        <div class="modal-title-row">
          <div>
            <span class="modal-cat">${cafe.kategori_utama}</span>
            <h2 id="modalCafeTitle">${cafe.nama_kafe}</h2>
            <p class="modal-addr">${cafe.alamat_singkat}</p>
          </div>
          <div class="modal-rating-box">
            <strong>★ ${cafe.rating}</strong>
            <span>${kmTxt}</span>
          </div>
        </div>

        <div class="modal-meta-strip">
          <span><strong>Jam buka:</strong> ${cafe.jam_buka}</span>
          <span><strong>Kawasan:</strong> ${cafe.kawasan}</span>
        </div>

        <div class="modal-highlight">
          <strong>Keunggulan Utama</strong>
          <p>${cafe.unggul_karena || cafe.catatan}</p>
        </div>

        <div class="modal-section">
          <h4>Penilaian Fasilitas</h4>
          <div class="detail-scores">${criteriaBarsHTML}</div>
        </div>

        ${
          reviewsHTML
            ? `<div class="modal-section">
                <h4>Ulasan Tertinggi Pengunjung</h4>
                <div class="reviews-list">${reviewsHTML}</div>
              </div>`
            : ""
        }

        <div class="modal-actions">
          <a href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Buka di Google Maps
          </a>
          <button type="button" class="btn btn-outline" data-share-cafe="${cafe.nama_kafe}">
            Salin Lokasi
          </button>
        </div>
      </div>
    `;

    const modal = document.getElementById("cafeDetailModal");
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeCafeDetailModal() {
    document.getElementById("cafeDetailModal").classList.add("hidden");
    document.body.classList.remove("modal-open");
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
        if (state.map) {
          state.map.invalidateSize();
          fitMainMap();
        }
      }, 90);
    }

    if (viewName === "cari" && state.resultMap) {
      setTimeout(() => state.resultMap.invalidateSize(), 90);
    }
  }

  function bindGlobalActions() {
    document.body.addEventListener("click", (e) => {
      const thumb = e.target.closest("[data-thumb-src]");
      if (thumb) {
        const mainImg = document.getElementById("modalMainImg");
        if (mainImg) mainImg.src = thumb.dataset.thumbSrc;
        document.querySelectorAll(".modal-thumb").forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        return;
      }

      const nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        closeCafeDetailModal();
        switchView(nav.dataset.nav);
        return;
      }

      const share = e.target.closest("[data-share-cafe]");
      if (share) {
        e.preventDefault();
        e.stopPropagation();
        copyShareInvite(share.dataset.shareCafe);
        return;
      }

      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        e.preventDefault();
        e.stopPropagation();
        openCafeDetailModal(detailBtn.dataset.openDetail);
        return;
      }

      // Jangan buka modal jika yang diklik adalah tautan Google Maps langsung
      if (e.target.closest("a[href]")) return;

      const card = e.target.closest("[data-card-cafe]");
      if (card) {
        openCafeDetailModal(card.dataset.cardCafe);
      }
    });

    document.getElementById("modalCloseBtn").addEventListener("click", closeCafeDetailModal);
    document.getElementById("cafeDetailModal").addEventListener("click", (e) => {
      if (e.target.id === "cafeDetailModal") closeCafeDetailModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCafeDetailModal();
    });
  }

  // ================= KARTU COFFEE SHOP (1 TOMBOL MAPS + KLIK DETAIL) =================
  function createCafeCardHTML(cafe, isRunnerUp) {
    const leftBadge = isRunnerUp
      ? `<span class="cover-badge-left">Rekomendasi #${cafe.ranking}</span>`
      : `<span class="cover-badge-left">${cafe.kawasan}</span>`;
    const rightBadge = isRunnerUp
      ? `<span class="cover-badge-right match">${cafe.matchRounded}% Sesuai</span>`
      : `<span class="cover-badge-right">★ ${cafe.rating}</span>`;
    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 3);
    const kmTxt = formatKm(distanceKmFromRef(cafe));

    return `
      <article class="cafe-card clickable-card" data-card-cafe="${cafe.nama_kafe}" tabindex="0" role="button" aria-label="Lihat detail ${cafe.nama_kafe}">
        <div class="cafe-cover">
          ${cafe.cover_img ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ""}
          ${leftBadge}
          ${rightBadge}
        </div>
        <div class="cafe-body">
          <div>
            <div class="cafe-meta-line">
              <span>${cafe.kategori_utama}</span>
              <span class="cafe-distance-chip">${kmTxt}</span>
            </div>
            <h3>${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>
            ${isRunnerUp && cafe.friendlyReason ? `<div class="cafe-reason">${cafe.friendlyReason}</div>` : ""}
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tags.map((t) => `<span class="feature-tag">${t}</span>`).join("")}</div>
          </div>
          <div class="card-actions">
            <a href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer" class="card-action-btn primary-btn-link">
              Buka di Google Maps
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function createSpotlightHTML(cafe) {
    const tags = (cafe.tags || Engine.buildFriendlyTags(cafe, CRITERIA)).slice(0, 4);
    const kmTxt = formatKm(distanceKmFromRef(cafe));
    return `
      <article class="spotlight-card clickable-card" data-card-cafe="${cafe.nama_kafe}" tabindex="0" role="button" aria-label="Lihat detail ${cafe.nama_kafe}">
        <div class="spotlight-media">
          ${cafe.cover_img ? `<img src="${cafe.cover_img}" alt="${cafe.nama_kafe}" decoding="async" onerror="this.style.display='none'" />` : ""}
          <span class="spotlight-rank-tag">Rekomendasi Utama #1 • ${cafe.kawasan}</span>
        </div>
        <div class="spotlight-content">
          <div>
            <div class="spotlight-match-row">
              <span class="spotlight-score-pill">${cafe.matchRounded}% Sesuai</span>
              <span class="spotlight-cat">★ ${cafe.rating} • ${kmTxt}</span>
            </div>
            <h3>${cafe.nama_kafe}</h3>
            <div class="cafe-location">${cafe.alamat_singkat}</div>
            <div class="match-meter"><div class="match-meter-fill" style="width: ${Math.min(100, cafe.matchRounded)}%"></div></div>
            <div class="cafe-reason">${cafe.unggul_karena || cafe.friendlyReason}</div>
            <p class="cafe-desc">${cafe.catatan}</p>
            <div class="tag-row">${tags.map((t) => `<span class="feature-tag">${t}</span>`).join("")}</div>
          </div>
          <div class="spotlight-actions">
            <a href="${getMapsUrl(cafe)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              Buka di Google Maps
            </a>
            <button type="button" class="btn btn-outline btn-sm" data-open-detail="${cafe.nama_kafe}">
              Lihat Detail & Ulasan
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // ================= BERANDA & DIREKTORI =================
  function renderFeaturedHome() {
    const names = [
      "Tanakala Coffee",
      "Lacof Coffee",
      "Lafera.Space",
      "Decaf Coffee",
      "Titik Kumpul Plata (TKP)",
      "Kedai Kopi Laris"
    ];
    document.getElementById("homeFeaturedGrid").innerHTML = names
      .map((n) => CAFES.find((c) => c.nama_kafe === n))
      .filter(Boolean)
      .map((c) => createCafeCardHTML(c, false))
      .join("");
  }

  function renderRegionFilterPills(containerId, activeValue) {
    const container = document.getElementById(containerId);
    container.innerHTML = REGIONS.map((reg) => {
      const count = reg === "Semua" ? CAFES.length : CAFES.filter((c) => c.kawasan === reg).length;
      const isAct = reg === activeValue;
      return `<button class="pill ${isAct ? "active" : ""}" type="button" data-region="${reg}">${reg} (${count})</button>`;
    }).join("");
  }

  function renderDirectoryGrid() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = CAFES.filter((c) => {
      const text = `${c.nama_kafe} ${c.kawasan} ${c.area} ${c.alamat_singkat} ${c.catatan}`.toLowerCase();
      const matchReg = state.activeFilter === "Semua" || c.kawasan === state.activeFilter;
      return (!q || text.includes(q)) && matchReg;
    });
    const grid = document.getElementById("allCafesGrid");
    grid.innerHTML = list.length
      ? list.map((c) => createCafeCardHTML(c, false)).join("")
      : `<p>Tidak ditemukan coffee shop yang sesuai dengan pencarian tersebut.</p>`;
  }

  function bindDirectoryEvents() {
    renderRegionFilterPills("cafeFilterPills", state.activeFilter);
    document.getElementById("cafeSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderDirectoryGrid();
    });
    document.getElementById("cafeFilterPills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-region]");
      if (!pill) return;
      state.activeFilter = pill.dataset.region;
      renderRegionFilterPills("cafeFilterPills", state.activeFilter);
      renderDirectoryGrid();
    });
  }

  // ================= PETA DENGAN TITIK ACUAN DINAMIS =================
  function populateRefPointSelect() {
    const sel = document.getElementById("refPointSelect");
    const opts = REF_POINTS.map((p) => `<option value="${p.id}">${p.nama}</option>`).join("");
    sel.innerHTML = opts + `<option value="custom" disabled>Titik kustom (klik di peta / GPS)</option>`;
    sel.value = state.refPoint.id;
  }

  function updateReferencePoint(newRef, statusMsg) {
    state.refPoint = { ...newRef };
    const sel = document.getElementById("refPointSelect");
    const isPreset = REF_POINTS.some((p) => p.id === newRef.id);
    if (sel) sel.value = isPreset ? newRef.id : "custom";

    const statusEl = document.getElementById("refStatusText");
    if (statusEl && statusMsg) statusEl.innerHTML = statusMsg;

    renderFeaturedHome();
    renderDirectoryGrid();
    renderMapView();
    if (state.lastResult && !document.getElementById("quizResultArea").classList.contains("hidden")) {
      renderQuizResults();
    }
  }

  function getMapCafes() {
    return CAFES.filter((c) => state.mapFilter === "Semua" || c.kawasan === state.mapFilter)
      .map((c) => ({ cafe: c, km: distanceKmFromRef(c) }))
      .sort((a, b) => a.km - b.km);
  }

  function renderMapView() {
    const items = getMapCafes();
    document.getElementById("mapCounterText").textContent = `${items.length} coffee shop`;
    document.getElementById("mapRefLabelText").textContent = `Urut dari terdekat ke ${state.refPoint.nama}`;

    document.getElementById("mapListContainer").innerHTML = items
      .map(
        ({ cafe, km }, idx) => `
        <button type="button" class="map-list-item" data-map-item="${cafe.nama_kafe}">
          <span class="map-list-num">${idx + 1}</span>
          <span class="map-list-text">
            <strong>${cafe.nama_kafe}</strong>
            <span>${cafe.kawasan} • ${formatKm(km)}</span>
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
    }).setView([0.52, 101.43], 12);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(state.map);

    state.markersLayer = window.L.layerGroup().addTo(state.map);

    // Klik langsung pada peta untuk memindahkan titik acuan
    state.map.on("click", (e) => {
      const { lat, lng } = e.latlng;
      updateReferencePoint(
        {
          id: "custom",
          nama: "Titik Pilihan di Peta",
          alamat: `Koordinat ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          lat,
          lng
        },
        `Titik acuan dipindahkan ke koordinat <strong>${lat.toFixed(4)}, ${lng.toFixed(4)}</strong>.`
      );
      showToast("Titik acuan peta diperbarui.");
    });

    updateMainMarkers(getMapCafes());
  }

  function updateMainMarkers(items) {
    if (!state.map || !window.L) return;
    state.markersLayer.clearLayers();
    state.markersByName = {};
    addRefMarker(state.markersLayer);

    items.forEach(({ cafe }, idx) => {
      const marker = window.L.marker([cafe.lat, cafe.lng], { icon: pinIcon(idx + 1) });
      marker.bindPopup(cafePopupHTML(cafe, idx + 1), POPUP_OPTS);
      marker.on("click", () => highlightListItem(cafe.nama_kafe));
      state.markersLayer.addLayer(marker);
      state.markersByName[cafe.nama_kafe] = marker;
    });
  }

  function fitMainMap(items) {
    if (!state.map) return;
    const coords = (items || getMapCafes()).map(({ cafe }) => [cafe.lat, cafe.lng]);
    if (state.refPoint) coords.push([state.refPoint.lat, state.refPoint.lng]);
    if (coords.length) state.map.fitBounds(window.L.latLngBounds(coords), { padding: [36, 36], maxZoom: 14 });
  }

  function focusCafeOnMap(cafeName) {
    const cafe = CAFES.find((c) => c.nama_kafe === cafeName);
    const marker = state.markersByName[cafeName];
    if (!state.map || !cafe || !marker) return;
    state.map.setView([cafe.lat, cafe.lng], 15, { animate: true });
    setTimeout(() => marker.openPopup(), 180);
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
    populateRefPointSelect();
    renderRegionFilterPills("mapFilterPills", state.mapFilter);

    document.getElementById("refPointSelect").addEventListener("change", (e) => {
      const picked = REF_POINTS.find((p) => p.id === e.target.value);
      if (!picked) return;
      updateReferencePoint(
        picked,
        `Titik acuan aktif: <strong>${picked.nama}</strong>. Jarak dihitung ulang otomatis.`
      );
      fitMainMap();
    });

    document.getElementById("useMyLocationBtn").addEventListener("click", () => {
      if (!navigator.geolocation) {
        showToast("Browser ini tidak mendukung deteksi lokasi GPS.");
        return;
      }
      showToast("Mencari lokasi GPS kamu...");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          updateReferencePoint(
            {
              id: "gps",
              nama: "Lokasiku Saat Ini (GPS)",
              alamat: `Koordinat ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
              lat: latitude,
              lng: longitude
            },
            `Menggunakan <strong>lokasimu saat ini (GPS)</strong> sebagai titik acuan.`
          );
          fitMainMap();
          showToast("Titik acuan berhasil diatur ke lokasimu.");
        },
        () => {
          showToast("Izin lokasi ditolak. Pilih titik acuan lewat dropdown atau klik peta.");
        }
      );
    });

    document.getElementById("mapFilterPills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-region]");
      if (!pill) return;
      state.mapFilter = pill.dataset.region;
      renderRegionFilterPills("mapFilterPills", state.mapFilter);
      renderMapView();
      fitMainMap();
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
      }).setView([0.52, 101.43], 12);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(state.resultMap);
      state.resultLayer = window.L.layerGroup().addTo(state.resultMap);
    }

    state.resultMap.invalidateSize();
    state.resultLayer.clearLayers();
    addRefMarker(state.resultLayer);

    const coords = state.refPoint ? [[state.refPoint.lat, state.refPoint.lng]] : [];
    top3.forEach((cafe) => {
      const m = window.L.marker([cafe.lat, cafe.lng], { icon: pinIcon(cafe.ranking) });
      m.bindPopup(cafePopupHTML(cafe, cafe.ranking), POPUP_OPTS);
      state.resultLayer.addLayer(m);
      coords.push([cafe.lat, cafe.lng]);
    });
    state.resultMap.fitBounds(window.L.latLngBounds(coords), { padding: [38, 38], maxZoom: 14 });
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
    }, 300);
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
      setTimeout(goNext, 160);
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
