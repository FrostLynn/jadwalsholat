/**
 * config.js
 * Konstanta global: API base URL, metadata waktu sholat, dan key sholat.
 */

const API_BASE = 'https://api.myquran.com/v3/sholat';

const PRAYER_META = {
  imsak:   { icon: '🌙', label: 'Imsak' },
  subuh:   { icon: '🌄', label: 'Subuh' },
  terbit:  { icon: '🌅', label: 'Terbit' },
  dhuha:   { icon: '☀️', label: 'Dhuha' },
  dzuhur:  { icon: '🔆', label: 'Dzuhur' },
  ashar:   { icon: '🌤️', label: 'Ashar' },
  maghrib: { icon: '🌇', label: 'Maghrib' },
  isya:    { icon: '🌃', label: 'Isya' },
};

/** Hanya waktu sholat wajib (untuk countdown & highlight aktif) */
const SHOLAT_KEYS = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
