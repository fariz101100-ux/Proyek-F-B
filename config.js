// Konfigurasi Cloud Database (Opsional - Gratis via Supabase)
// Jika diisi, data tersimpan di cloud berdasarkan ID Akun / Cabang sehingga pindah device otomatis ikut.
// Jika dikosongkan, sistem otomatis memakai penyimpanan per-akun di browser (ALFARIZI_ACCOUNT_DB_V4).
window.ALFARIZI_CLOUD_CONFIG = {
  enabled: false,
  supabaseUrl: "",     // contoh: "https://xxxx.supabase.co"
  supabaseAnonKey: ""  // contoh: "eyJhbGciOi..."
};
