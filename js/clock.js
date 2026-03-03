/**
 * clock.js
 * Jam real-time & countdown ke waktu sholat berikutnya.
 */

// ── Referensi elemen DOM ─────────────────────────────────
const $clockSection        = document.getElementById('clockSection');
const $clockTime           = document.getElementById('clockTime');
const $clockDate           = document.getElementById('clockDate');
const $nextPrayerInfo      = document.getElementById('nextPrayerInfo');
const $nextPrayerName      = document.getElementById('nextPrayerName');
const $nextPrayerCountdown = document.getElementById('nextPrayerCountdown');

let clockInterval = null;

/**
 * Mulai jam real-time.
 */
function startClock() {
  $clockSection.style.display = 'block';
  if (clockInterval) clearInterval(clockInterval);
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
}

/**
 * Update tampilan jam setiap detik.
 */
function updateClock() {
  const now = new Date();

  // Waktu
  $clockTime.textContent = now.toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });

  // Tanggal
  $clockDate.textContent = now.toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // Countdown sholat berikutnya
  if (currentSchedule) {
    updateNextPrayer(now);
    // Re-render kartu setiap pergantian menit untuk update highlight
    if (now.getSeconds() === 0) {
      renderSchedule(currentSchedule);
    }
  }
}

/**
 * Hitung & tampilkan countdown ke sholat berikutnya.
 */
function updateNextPrayer(now) {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  let nextKey = null;
  let nextMinutes = null;

  for (const key of SHOLAT_KEYS) {
    const [h, m] = currentSchedule[key].split(':').map(Number);
    const prayerMin = h * 60 + m;
    if (prayerMin > currentMinutes) {
      nextKey = key;
      nextMinutes = prayerMin;
      break;
    }
  }

  if (nextKey) {
    $nextPrayerInfo.style.display = 'flex';
    $nextPrayerName.textContent = PRAYER_META[nextKey].icon + ' ' + PRAYER_META[nextKey].label;

    const diffTotalSec = (nextMinutes * 60) - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds());
    const dh = Math.floor(diffTotalSec / 3600);
    const dm = Math.floor((diffTotalSec % 3600) / 60);
    const ds = diffTotalSec % 60;

    let countdown = '';
    if (dh > 0) countdown += `${dh}j `;
    countdown += `${dm}m ${ds}d`;

    $nextPrayerCountdown.textContent = `−${countdown}`;
  } else {
    // Lewat Isya — tampilkan Subuh besok
    $nextPrayerInfo.style.display = 'flex';
    $nextPrayerName.textContent = '🌄 Subuh (besok)';
    $nextPrayerCountdown.textContent = '';
  }
}
