/**
 * ui.js
 * Rendering DOM: info bar, kartu jadwal, state loading/error.
 */

// ── Referensi elemen DOM ─────────────────────────────────
const $searchInput       = document.getElementById('searchInput');
const $dropdown          = document.getElementById('dropdown');
const $scheduleContainer = document.getElementById('scheduleContainer');
const $infoBar           = document.getElementById('infoBar');

/**
 * Render info bar (tanggal, kota, provinsi).
 */
function renderInfoBar(data, jadwal) {
  $infoBar.style.display = 'flex';
  $infoBar.innerHTML = `
    <span class="info-chip date-chip">📅 ${jadwal.tanggal}</span>
    <span class="info-chip city-chip">📍 ${data.kabko}</span>
    ${data.prov ? `<span class="info-chip prov-chip">🏛️ ${data.prov}</span>` : ''}
  `;
}

/**
 * Render kartu-kartu jadwal sholat.
 */
function renderSchedule(jadwal) {
  const keys = Object.keys(PRAYER_META);
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Tentukan sholat yang sedang berlangsung
  let activePrayer = null;
  for (let i = SHOLAT_KEYS.length - 1; i >= 0; i--) {
    const key = SHOLAT_KEYS[i];
    const [h, m] = jadwal[key].split(':').map(Number);
    if (currentMinutes >= h * 60 + m) {
      activePrayer = key;
      break;
    }
  }

  const cards = keys.map(key => {
    const meta = PRAYER_META[key];
    const time = jadwal[key] || '--:--';
    const isActive = key === activePrayer;

    return `
      <div class="prayer-card ${key} ${isActive ? 'active-prayer' : ''} animate-in">
        <span class="badge-now">● Sekarang</span>
        <div class="prayer-icon">${meta.icon}</div>
        <div class="prayer-name">${meta.label}</div>
        <div class="prayer-time">${time}</div>
      </div>
    `;
  }).join('');

  $scheduleContainer.innerHTML = `<div class="schedule-grid">${cards}</div>`;
}

/**
 * Tampilkan state loading.
 */
function showLoading() {
  $infoBar.style.display = 'none';
  document.getElementById('clockSection').style.display = 'none';
  $scheduleContainer.innerHTML = `
    <div class="card">
      <div class="state-message">
        <div class="spinner"></div>
        <h3>Memuat Jadwal...</h3>
        <p>Mengambil data dari server</p>
      </div>
    </div>
  `;
}

/**
 * Tampilkan state error.
 */
function showError(msg) {
  $scheduleContainer.innerHTML = `
    <div class="card">
      <div class="state-message">
        <div class="state-icon">⚠️</div>
        <h3>Oops!</h3>
        <p>${msg}</p>
      </div>
    </div>
  `;
}

/**
 * Render dropdown hasil pencarian kota.
 */
function renderDropdown(cities) {
  if (cities.length === 0) {
    $dropdown.innerHTML = '<div class="dropdown-item" style="opacity:0.5;">Kota tidak ditemukan</div>';
    return;
  }

  $dropdown.innerHTML = cities.map(city =>
    `<div class="dropdown-item" onclick="selectCity('${city.id}', '${city.lokasi.replace(/'/g, "\\'")}')">${city.lokasi}</div>`
  ).join('');
}

/**
 * Tampilkan teks "Mencari..." di dropdown.
 */
function showDropdownLoading() {
  $dropdown.innerHTML = '<div class="dropdown-item" style="opacity:0.5;">Mencari...</div>';
  $dropdown.classList.add('active');
}

/**
 * Tampilkan teks error di dropdown.
 */
function showDropdownError() {
  $dropdown.innerHTML = '<div class="dropdown-item" style="opacity:0.5;">Gagal mencari kota</div>';
}
