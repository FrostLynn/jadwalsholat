/**
 * api.js
 * Semua pemanggilan ke MyQuran API: pencarian kota & pengambilan jadwal.
 */

/**
 * Cari kota berdasarkan keyword.
 * @param {string} query - Nama kota/kabupaten.
 * @returns {Promise<Array<{id: string, lokasi: string}>>}
 */
async function searchCityAPI(query) {
  const res = await fetch(`${API_BASE}/kota/cari/${encodeURIComponent(query)}`);
  const json = await res.json();

  if (!json.status || !json.data || json.data.length === 0) {
    return [];
  }
  return json.data;
}

/**
 * Ambil jadwal sholat untuk kota & tanggal tertentu.
 * @param {string} cityId - ID kota dari API.
 * @param {string} dateStr - Format YYYY-MM-DD.
 * @returns {Promise<{data: object, jadwal: object}|null>}
 */
async function fetchScheduleAPI(cityId, dateStr) {
  const res = await fetch(`${API_BASE}/jadwal/${cityId}/${dateStr}`);
  const json = await res.json();

  if (!json.status || !json.data || !json.data.jadwal) {
    return null;
  }

  const jadwal = json.data.jadwal[dateStr];
  if (!jadwal) return null;

  return { data: json.data, jadwal };
}

/**
 * Menghasilkan string tanggal hari ini dalam format YYYY-MM-DD.
 * @returns {string}
 */
function getTodayStr() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}
