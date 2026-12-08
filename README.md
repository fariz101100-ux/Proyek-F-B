# Sistem Terpadu F&B — Al Farizi (v4)

## Isi Paket File
1. `index.html` — Sistem Induk (Dompet Utama, penyaluran modal cabang, setor laba bersih ke Dompet Utama, grafik PNL `Day / Week / Monthly / Year`, rekap pergerakan usaha per cabang, pengaturan menu, varian/toping/ukuran/extra kopi per cabang, dan akun kasir/display).
2. `kasir.html` — Web Kasir Cabang (Tema merah-putih, header nama cabang + hari/tanggal/WIB, 2 kolom utama: Dashboard Kasir & Menu Pemesanan + Antrean, modal varian/toping/ukuran/extra kopi, pembayaran Cash/QRIS, OPEN/CLOSE & closingan harian, serta menu Operasional dengan catatan wajib).
3. `order.html` — Display Menu & Pemesanan Cabang (Login akun cabang terlebih dahulu, tema merah-putih, header nama cabang + hari/tanggal/WIB, fitur `+` / `-` dan pilihan varian/toping/ukuran/extra kopi).
4. `shared-sync.js` & `config.js` — Sinkronisasi data per akun/cabang, format waktu WIB, dan konfigurasi Supabase opsional.

## Penjelasan Fitur Import JSON & Export JSON
- **Export JSON:** Mengunduh seluruh data sistem (nama perusahaan, saldo Dompet Utama, modal cabang, daftar menu, stok, akun, riwayat transaksi, dan riwayat closingan) ke dalam satu file `.json` (`alfarizi-fnb-backup.json`) sebagai **cadangan (backup)** atau untuk dipindahkan ke perangkat/browser lain.
- **Import JSON:** Memuat kembali file `.json` hasil *Export JSON* ke dalam sistem agar data lama atau data dari perangkat lain bisa dipulihkan/digunakan kembali.

## Cara Update di GitHub
1. Buka repository GitHub tempat sistem ini dijalankan.
2. Upload/timpa file yang diperbarui (`index.html`, `kasir.html`, `order.html`, `shared-sync.js`, `config.js`, `README.md`).
3. Commit perubahan ke branch utama (misalnya `main`), lalu tunggu proses GitHub Pages selesai (biasanya 30–60 detik).
