# web1-kelompok5

# Rumah Kain Galuh Banyu

Website statis dan dashboard admin untuk UMKM kain sasirangan **fiktif** (Tema 5: UMKM Lokal).
Tugas Akhir Kelompok Pemrograman Web 1 (TIF1303). Kelompok 05.

## Anggota

| Kode | Nama | NPM | Peran | Website statis | Dashboard |
| --- | --- | --- | --- | --- | --- |
| A | Putri | 2510010230 | Ketua & Integrator | Beranda | Ringkasan |
| B | Dhiya Ul Atsqiya | 2510010339 | Penanggung jawab Website Statis | Tentang, Katalog | Laporan stok |
| C | Rafi Akmal Habibi | 2510010093 | Penanggung jawab Dashboard Data | Kontak | Data pesanan |

## Tautan

- GitHub Pages: `https://github.com/putri-24code/web1-kelompok05.git`
- Video presentasi (YouTube, Tidak publik): _(diisi setelah diunggah)_

## Peta halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Pengantar usaha, motif pilihan, testimoni ilustrasi |
| Tentang | `tentang.html` | Profil usaha, video proses dengan takarir dan transkrip |
| Katalog | `katalog.html` | 6 motif, filter bahan (katun/sutra), tabel harga |
| Kontak | `kontak.html` | Formulir pesanan dengan validasi JavaScript |
| Konfirmasi | `konfirmasi.html` | Pemberitahuan setelah formulir lolos validasi |
| Admin: Ringkasan | `admin/index.html` | Kartu statistik dan daftar pesanan menunggu |
| Admin: Data pesanan | `admin/pesanan.html` | Tabel, pencarian, filter status, tambah dan hapus |
| Admin: Laporan stok | `admin/laporan.html` | Tabel stok kain |

Tautan **Admin** di footer website menuju dashboard, dan tautan **Ke website** di navbar dashboard kembali ke Beranda.

## Teknologi

HTML5, CSS3, dan JavaScript tanpa framework untuk website statis; Bootstrap 5.3.3 (CDN) untuk dashboard.

## Struktur folder

```
web1-kelompok05/
├── index.html, tentang.html, katalog.html, kontak.html, konfirmasi.html
├── assets/        css/, js/, img/, media/
├── admin/         index.html, pesanan.html, laporan.html, css/, js/
├── docs/          proposal, laporan, logbook, tangkapan/
└── README.md
```

## Cara menjalankan

1. Unduh atau clone repositori ini.
2. Buka `index.html` di peramban, atau gunakan Live Server di VS Code.
3. Dashboard memerlukan internet untuk memuat Bootstrap dari CDN.

Ini hanya antarmuka (front-end): tidak ada server, basis data, atau login. Formulir tidak mengirim data, dan data dashboard kembali ke kondisi awal saat halaman dimuat ulang.

## Sumber aset

- [Bootstrap 5.3.3](https://getbootstrap.com/docs/5.3/) (lisensi MIT).
- Referensi: [MDN Web Docs](https://developer.mozilla.org/).