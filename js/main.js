/**
 * main.js
 * Inisialisasi aplikasi: event listener, pemilihan kota, orkestrasi.
 */

let currentSchedule = null;
let selectedCity = null;
let searchTimeout = null;

// ── Event Listeners ──────────────────────────────────────

$searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  const query = $searchInput.value.trim();
  if (query.length < 2) {
    $dropdown.classList.remove('active');
    return;
  }
  searchTimeout = setTimeout(() => handleSearch(), 400);
});

$searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    clearTimeout(searchTimeout);
    handleSearch();
  }
});

// Tutup dropdown saat klik di luar
document.addEventListener('click', (e) => {
  if (!document.getElementById('searchCard').contains(e.target)) {
    $dropdown.classList.remove('active');
  }
});

// ── Search Handler ───────────────────────────────────────

async function handleSearch() {
  const query = $searchInput.value.trim();
  if (query.length < 2) return;

  showDropdownLoading();

  try {
    const cities = await searchCityAPI(query);
    renderDropdown(cities);
  } catch (err) {
    showDropdownError();
  }
}

// Expose ke onclick inline di dropdown
window.searchCity = handleSearch;

// ── Select City & Fetch Schedule ─────────────────────────

async function selectCity(id, name) {
  selectedCity = { id, name };
  $searchInput.value = name;
  $dropdown.classList.remove('active');

  // Simpan ke localStorage
  localStorage.setItem('jadwal_city', JSON.stringify({ id, name }));

  showLoading();
  await fetchSchedule(id);
}

// Expose ke onclick inline di dropdown
window.selectCity = selectCity;

async function fetchSchedule(cityId) {
  const dateStr = getTodayStr();

  try {
    const result = await fetchScheduleAPI(cityId, dateStr);

    if (!result) {
      showError('Jadwal tidak tersedia untuk tanggal ini.');
      return;
    }

    currentSchedule = result.jadwal;
    renderInfoBar(result.data, result.jadwal);
    renderSchedule(result.jadwal);
    startClock();
  } catch (err) {
    showError('Gagal memuat jadwal. Coba lagi nanti.');
  }
}

// ── Init: Muat kota tersimpan ────────────────────────────

(function init() {
  const saved = localStorage.getItem('jadwal_city');
  if (saved) {
    try {
      const city = JSON.parse(saved);
      selectCity(city.id, city.name);
    } catch (_) {}
  }
})();
