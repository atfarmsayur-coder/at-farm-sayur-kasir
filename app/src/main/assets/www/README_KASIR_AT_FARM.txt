AT FARM SAYUR — APLIKASI AKUN KASIR (TERPISAH)

ISI PAKET
- cashier.html : aplikasi kasir.
- api.js dan config.js : koneksi API yang sudah digunakan proyek.
- Code.gs : salinan backend bersama untuk referensi/pemeliharaan; bukan frontend Admin.
- icons/, manifest.webmanifest, sw.js : aset PWA.
- index.html : langsung membuka aplikasi Kasir.

PERBAIKAN CETAK NOTA
1. Tombol SIMPAN + CETAK NOTA mengirim transaksi ke server terlebih dahulu.
2. Keranjang baru dibersihkan setelah server mengonfirmasi transaksi tersimpan.
3. Preview nota tampil sebagai panel di dalam aplikasi, bukan pop-up/jendela baru.
4. BATAL menutup preview; transaksi tetap tersimpan.
5. CETAK NOTA membuka dialog cetak perangkat. Setelah dialog ditutup, preview ditutup.
6. Tidak memakai window.open() atau bergantung pada window.opener.
7. Penghapusan antrean lokal setelah server sukses diperbaiki agar tidak tertahan oleh status transaksi sedang diproses.

CARA PASANG FRONTEND KASIR
- Backup situs/repository yang sedang aktif.
- Unggah isi folder paket ini ke repository/site khusus Kasir.
- Pastikan cashier.html, api.js, config.js, sw.js, manifest.webmanifest dan folder icons berada pada root yang sama.
- URL API tetap menggunakan endpoint AT FARM yang sudah ada di config.js.
- Jangan mengganti atau membuat backend/database baru. Backend tetap backend bersama Admin dan Kasir.
- Setelah publish, tutup aplikasi Kasir di HP, lalu buka ulang. Jika versi lama masih tampil, lakukan hard refresh dan bersihkan cache PWA.

CATATAN PENGUJIAN
- Pemeriksaan sintaks JavaScript dan integritas ZIP telah dilakukan.
- Belum diuji langsung pada printer/HP fisik. Uji transaksi nominal kecil dan pastikan transaksi muncul di Riwayat sebelum digunakan operasional.
- CETAK menggunakan dialog cetak perangkat; dukungan printer bergantung pada Android/browser dan layanan cetak yang terpasang.
