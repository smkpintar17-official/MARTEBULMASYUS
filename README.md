# Martabak & Terang Bulan Mas Yus — Landing Page

Landing page statis, responsif, dan siap deploy ke Cloudflare Pages melalui GitHub.

## Isi project
- `index.html` — halaman utama, menu dan harga, poster popup, lokasi, CTA WhatsApp.
- `style.css` — tema krem, merah, hitam, animasi, dan tampilan mobile.
- `script.js` — popup poster (sekali per sesi), filter menu, navigasi mobile.
- `assets/` — logo maskot Mas Yus, foto gerobak, poster SMK PINTAR, maskot sekolah, dan foto menu asli.

## Jalankan lokal
Cara paling mudah: buka `index.html` di browser. Untuk local server, jalankan `python -m http.server 8080` dari folder project, lalu buka `http://localhost:8080`.

## Deploy dengan GitHub + Cloudflare Pages
1. Ekstrak ZIP project ini.
2. Buat repository baru di GitHub, misalnya `martabak-mas-yus`.
3. Upload seluruh isi folder project (pastikan `index.html` ada di root repository), lalu commit.
4. Masuk Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
5. Pilih repository `martabak-mas-yus`.
6. Framework preset: **None**. Build command: kosongkan. Build output directory: `/` (root). Root directory: `/`.
7. Klik **Save and Deploy**. Setelah selesai, Cloudflare memberikan alamat `*.pages.dev`.
8. Setiap push/commit baru ke branch production akan memicu deployment otomatis.

## Ganti konten
- Nomor admin WhatsApp: cari `6287731755347` di `index.html` (format wa.me tanpa tanda + atau spasi).
- Harga dan nama menu: edit kartu menu di `index.html`.
- Lokasi: ubah alamat dan URL Google Maps pada bagian `#lokasi`.
- Gambar: ganti file terkait di `assets/` dengan nama file yang sama, atau ubah path di HTML.
- Popup poster muncul sekali per tab/sesi browser. Untuk melihat ulang, tutup tab lalu buka lagi atau hapus session storage situs.

## Catatan
- Website ini tidak menggunakan database/backend; pesanan diarahkan langsung ke WhatsApp admin.
- Akun GitHub dan Cloudflare belum dihubungkan dari sini. Hubungkan repository melalui dashboard Cloudflare sesuai langkah di atas.
- Pastikan harga, alamat, dan nomor kontak sudah dicek oleh pemilik sebelum website dipublikasikan.
