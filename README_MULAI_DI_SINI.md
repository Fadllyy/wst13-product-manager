# Web Software Tools — Pertemuan 13
## Product Manager Browser Testing Lab

**Status:** project mahasiswa. Terdapat **1 bug antarmuka yang disengaja**, **1 skenario test TODO**, dan contoh GitHub Actions. Jawaban tidak disertakan.

### Kebutuhan
- Windows + Docker Desktop aktif (dengan Compose).
- Bun terpasang untuk mengelola dependency.
- Node.js LTS disarankan agar Playwright Test dapat berjalan konsisten.

### Mulai (PowerShell di folder project)
```powershell
Copy-Item .env.example .env
bun install
bunx playwright install chromium
docker compose up -d --build
```

Buka `http://localhost:3000` dan pastikan halaman tampil. Jika kontainer baru dibuat, database mungkin perlu beberapa saat hingga sehat.

### Jalankan tes
```powershell
bunx playwright test
bunx playwright show-report
```

**Diharapkan:** skenario #04 gagal sebelum bug diperbaiki, sedangkan #05 dilewati karena belum dibuat. Skenario lain seharusnya berjalan bila lingkungan siap.

### Tugas mahasiswa
1. Jalankan dan jelaskan tes #01–#04.
2. Temukan kegagalan #04 dengan error Playwright dan screenshot/trace.
3. Perbaiki UI agar menampilkan pesan `Nama produk wajib diisi` sebelum request dikirim.
4. Selesaikan skenario #05: ubah harga lalu periksa hasilnya.
5. Jalankan seluruh pengujian ulang; pastikan tidak ada yang gagal/dilewati.
6. Kirim repository dan laporan pada `LAPORAN_MAHASISWA.md`.

### Catatan
- Akun, password, dan data pada `.env.example` adalah dummy untuk latihan lokal, **tidak untuk production**.
- Tes #03 menambah produk ke database, sehingga data bertambah ketika tes dijalankan berulang.
- Jangan gunakan `docker compose down -v` kecuali memang ingin menghapus volume MySQL latihan.
- Workflow GitHub Actions `workflow_dispatch` hanya dijalankan manual agar tidak otomatis memakai menit runner setiap push.
- Pengujian Playwright membutuhkan **browser** dan aplikasi yang sudah berjalan; `bun test` bukan pengganti `bunx playwright test`.
