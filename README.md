# Jadwal Sholat

Website jadwal sholat harian untuk seluruh kota/kabupaten di Indonesia, menggunakan data dari Kementerian Agama (via MyQuran API). Dibangun dengan vanilla HTML/CSS/JS dan desain Neo Brutalism.

## Fitur

- **Pencarian Kota** — Cari kota/kabupaten se-Indonesia dengan live search
- **8 Waktu Sholat** — Imsak, Subuh, Terbit, Dhuha, Dzuhur, Ashar, Maghrib, Isya
- **Jam Real-time** — Jam digital yang terus berjalan
- **Countdown** — Hitung mundur ke waktu sholat berikutnya
- **Highlight Aktif** — Waktu sholat yang sedang berlangsung ditandai otomatis
- **Simpan Kota** — Kota terakhir disimpan di localStorage, otomatis dimuat saat kembali
- **Responsif** — Tampilan menyesuaikan di desktop, tablet, dan mobile

## Tech Stack

- HTML5
- CSS3 (Neo Brutalism UI)
- Vanilla JavaScript
- [MyQuran API v3](https://api.myquran.com/v3/sholat)

## Struktur Folder

```
jadwal/
├── index.html          # Halaman utama
├── css/
│   └── style.css       # Styling Neo Brutalism
└── js/
    ├── config.js       # Konstanta & konfigurasi
    ├── api.js          # Pemanggilan API
    ├── ui.js           # Rendering DOM
    ├── clock.js        # Jam & countdown
    └── main.js         # Inisialisasi & event handler
```

## Menjalankan

Cukup buka `index.html` di browser, atau jalankan local server:

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .
```

Lalu buka `http://localhost:8080`.

## API

Data bersumber dari [Bimas Islam Kemenag RI](https://bimasislam.kemenag.go.id) melalui:

| Endpoint | Keterangan |
|---|---|
| `GET /v3/sholat/kota/cari/{keyword}` | Cari kota berdasarkan nama |
| `GET /v3/sholat/jadwal/{id}/{YYYY-MM-DD}` | Jadwal sholat per kota per tanggal |

Base URL: `https://api.myquran.com`

## Lisensi

MIT
