# Sistem Terpadu F&B — Al Farizi (v5)

## Isi Paket File
1. `index.html` — Sistem Induk (Dompet Utama, penyaluran modal cabang, setor laba bersih ke Dompet Utama, grafik PNL `Day / Week / Monthly / Year`, rekap pergerakan usaha per cabang, pengaturan menu, pengaturan varian/rasa/toping/ukuran/extra kopi beserta harga tambahan atau gratis per cabang, dan akun kasir/display).
2. `kasir.html` — Web Kasir Cabang (Tema merah-putih, header nama cabang + hari/tanggal/WIB, 2 kolom utama: Dashboard Kasir & Menu Pemesanan + Antrean, modal pilihan varian/rasa/toping/ukuran/extra kopi dengan kalkulasi harga otomatis, pembayaran Cash/QRIS, OPEN/CLOSE & closingan harian, serta menu Operasional dengan catatan wajib).
3. `order.html` — Display Menu & Pemesanan Cabang (Login akun cabang terlebih dahulu, tema merah-putih, header nama cabang + hari/tanggal/WIB, fitur `+` / `-` dan modal pilihan varian/rasa/toping/ukuran/extra kopi dengan kalkulasi harga otomatis).
4. `shared-sync.js` & `config.js` — Sinkronisasi data per akun/cabang, struktur harga opsi (`{ name, price }`), format waktu WIB, dan konfigurasi Supabase opsional.

## Cara Update di GitHub
1. Buka repository GitHub tempat sistem ini dijalankan.
2. Timpa file berikut: `shared-sync.js`, `index.html`, `kasir.html`, `order.html` (dan `config.js` / `README.md` jika ingin sekalian diperbarui).
3. Commit perubahan ke branch utama (`main`), lalu tunggu proses GitHub Pages selesai (biasanya 30–60 detik).
