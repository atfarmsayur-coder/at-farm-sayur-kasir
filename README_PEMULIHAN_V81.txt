AT FARM SAYUR — KASIR UTAMA (PAKET PEMULIHAN V81)

PAKET INI
- Mempertahankan aplikasi dan backend yang ada pada arsip repository yang Anda kirim.
- Mempertahankan fitur kasir, katalog, keranjang pelanggan, transaksi, pembayaran/cicilan,
  riwayat pembelian, piutang, akun, dan preview/cetak nota yang sudah ada di sumber.
- Memperbaiki konfigurasi PWA agar ikon 192/512 terbaca standar.
- Memperbarui cache aplikasi agar perangkat mengambil file terbaru.
- Service worker hanya menghapus cache milik AT FARM KASIR, tidak cache aplikasi lain.
- API tetap diarahkan ke Cloudflare Worker yang tercantum di config.js.
- Tidak mengubah Code.gs, database, struktur data, URL Worker, maupun akun.

CARA MEMASANG
1. Cadangkan repository at-farm-sayur-kasir terlebih dahulu.
2. Ekstrak ZIP ini.
3. Unggah seluruh ISI folder at-farm-sayur-kasir-main ke root repository
   https://github.com/atfarmsayur-coder/at-farm-sayur-kasir pada branch main.
4. Pilih commit langsung ke main jika GitHub menawarkan pilihan tersebut.
5. Tunggu GitHub Pages selesai deploy (centang hijau).
6. Buka https://atfarmsayur-coder.github.io/at-farm-sayur-kasir/
7. Di HP, tutup aplikasi lama lalu buka ulang. Bila masih versi lama, hapus aplikasi PWA lama
   dari layar utama dan buka ulang URL di Chrome untuk memasang versi terbaru.

PENTING
- Jangan menghapus atau mengganti repository lama.
- Jangan menjalankan setupDatabase() dan jangan mengganti Code.gs.
- Transaksi memerlukan koneksi internet dan backend/Worker yang aktif.
- Cetak nota memerlukan dukungan dialog cetak browser/Android dan printer yang terpasang.
- PWA offline menyimpan shell/halaman; ini bukan jaminan transaksi bisa disimpan ke server saat offline.
- Lakukan uji transaksi nominal kecil: simpan, cek riwayat, lalu uji cetak nota.
- ZIP ini telah diperiksa sintaks JavaScript dan struktur arsip. Pengujian transaksi langsung
  ke spreadsheet produksi dan printer fisik belum dapat dilakukan dari lingkungan ini.
