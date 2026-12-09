# Filmanesia Lite

Frontend mandiri (React + Vite + TypeScript, Axios, TanStack Query) yang mengikuti pola pemanggilan data pada `rizalfirmansyah120593-byte/Filmanesia_v3`.

## Tentang sumber data

Filmanesia_v3 tidak memiliki backend khusus untuk data film. Data film diambil langsung dari **TMDB** (The Movie Database), API publik pihak ketiga, dipanggil langsung dari browser. Proyek ini meniru pola endpoint yang sama dari `src/pages/Home/Fetcher.js` milik mereka.

Fitur akun, watchlist (Supabase), artikel editorial, dan otomatisasi (PocketBase, Facebook) milik repo asli **tidak** disertakan karena membutuhkan infrastruktur milik Anda sendiri.

## Menjalankan

1. Dapatkan API key gratis di https://www.themoviedb.org (Settings → API → API Key v3 auth).
2. `cp .env.example .env`, isi `VITE_TMDB_API`.
3. `npm install && npm run dev`.

## Struktur
- `src/types` — skema respons TMDB
- `src/api` — Axios client + services per domain (genre, discover, trending, search, movie, tv, person)
- `src/hooks` — hook TanStack Query
- `src/components`, `src/pages`

## Endpoint yang dipakai
`/genre/{type}/list`, `/discover/{type}`, `/trending/{type}/{window}`, `/search/multi`, `/movie/{id}`, `/movie/{id}/recommendations`, `/tv/{id}`, `/tv/{id}/season/{n}`, `/tv/{id}/recommendations`, `/person/{id}`, `/person/{id}/combined_credits`.

## Player video
Sama seperti sumber asli: iframe ke `vidlink.pro` berdasarkan ID TMDB. Ini layanan pihak ketiga di luar kendali proyek ini — keberhasilan pemutaran bergantung pada mereka, bukan pada kode di sini.

## Catatan pengujian
Dibangun dan di-typecheck di sandbox tanpa akses ke `api.themoviedb.org`, jadi panggilan API belum diuji langsung dengan key asli. Bentuk endpoint dan skema error (`{status_code, status_message, success:false}`) dicocokkan dari kode sumber dan dokumentasi resmi TMDB. Uji coba pertama di mesin Anda sendiri.
