# Sistem Terpadu F&B — Al Farizi (v3)

Paket lengkap terdiri dari:
1. `index.html` — Sistem Induk (Stockbit Dark/Light, PNL Chart, Deposit/Withdraw wajib catatan, Tab Stok, Tab Kelola Menu/Cabang/Akun, Tab Detail per Cabang, Filter & Pagination 50/100/200).
2. `kasir.html` — Web Kasir / POS (Tema Alfamart Merah-Biru-Putih, Login akun kasir, Antrean Self-Order, Toggle Sold Out, Cetak Struk, Kas Keluar/Masuk).
3. `order.html` — Web Display & Pemesanan Customer (Tema Alfamart, pilih varian, kirim ke antrean kasir).
4. `shared-sync.js` & `config.js` — Pengikat data per ID akun kasir dan sinkronisasi cloud opsional.

## Catatan Refresh & Data Per Akun
- Auto-refresh diatur setiap **90 detik** (lebih lama agar tidak mengganggu ketikan) dan **tetap mempertahankan tab/tampilan yang sedang dibuka** serta posisi scroll. Tersedia juga tombol **Refresh** manual.
- Setiap transaksi dan antrean kasir disimpan dalam bucket **ID akun kasir** (`accountData[accountId]`), sehingga saat akun kasir dipakai di device lain (dengan konfigurasi/backup yang sama), data transaksi akun tersebut ikut terbaca.
