# Layar & Lapangan – Film (TMDB) dan Sepak Bola (TheSportsDB)

Tugas akhir Pemrograman Web. Frontend HTML, CSS, JavaScript berbasis Node.js (Vite) dengan Bootstrap 5 dan CSS tambahan buatan sendiri. Situs memiliki dua bagian yang dipilih lewat navbar.

## Fitur
| Bagian | Daftar konten | Pencarian | Detail konten | API |
|---|---|---|---|---|
| Film | Grid poster film populer + "Muat lebih banyak" | Cari judul film | Sinopsis, genre, durasi, rating, sutradara, pemeran, trailer | [TMDB](https://developer.themoviedb.org/docs) |
| Sepak Bola | Grid klub per liga (5 liga top Eropa) | Cari nama klub | Profil klub, stadion, deskripsi, pertandingan terakhir | [TheSportsDB](https://www.thesportsdb.com/documentation) |

## Menjalankan
```bash
npm install
cp .env.example .env     # isi VITE_TMDB_API_KEY (hanya untuk bagian Film)
npm run dev
```
Buka http://localhost:5173. Bagian Sepak Bola langsung jalan tanpa API key.

> File `.env` ada di `.gitignore`, jadi API key tidak ikut terunggah ke GitHub. Namun variabel `VITE_*` ikut masuk ke JavaScript hasil build, sehingga key tetap bisa dilihat pengunjung jika situs di-deploy.

## Batasan API gratis TheSportsDB
- Daftar klub maksimal 10 per liga.
- Pencarian mencakup klub dalam daftar kelima liga tersebut, ditambah hasil pencarian API yang sangat terbatas.
- Pertandingan terakhir hanya 1 laga kandang.
- Maksimal 30 permintaan per menit.

## Struktur
```
index.html          Film: daftar + pencarian
detail-film.html    Film: detail (?id=...)
klub.html           Sepak Bola: daftar + pencarian
detail-klub.html    Sepak Bola: detail (?id=...)
css/custom.css      CSS buatan sendiri
js/navbar.js        navbar bersama + memuat Bootstrap
js/tmdb.js          fetch ke TMDB
js/sportsdb.js      fetch ke TheSportsDB
js/utils.js         fungsi bantu
js/films.js, film-detail.js, clubs.js, club-detail.js   logika tiap halaman
```
