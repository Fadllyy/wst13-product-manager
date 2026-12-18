# Laporan Praktikum Pertemuan 13
Nama: Muhammad Fadly Fahrozzy
NPM: 12523005
Kelas: TI B
URL GitHub: https://github.com/Fadllyy/wst13-product-manager

## 1. Pemeriksaan lingkungan
- **Hasil `docker compose ps`:** Container `wst13_product_manager-db-1` (MySQL 8.4) dan service aplikasi `app` berjalan dengan status `Up` / `healthy` setelah menjalankan `docker compose up -d --build`.
- **Node.js:** `v26.15.1`
- **URL aplikasi:** `http://localhost:3000` (sesuai konfigurasi `playwright.config.ts` / `compose.yaml`)
- **Repository GitHub:** `https://github.com/Fadllyy/wst13-product-manager`

## 2. Hasil pengujian awal
| Skenario | Passed / Failed / Skipped | Bukti pemeriksaan |
|---|---|---|
| 01 | Passed | Halaman Product Manager berhasil dibuka (`716ms`) |
| 02 | Failed | *Strict mode violation*: `getByRole('cell', { name: 'Keyboard' })` cocok dengan 2 elemen (`<td>Keyboard</td>` dan tombol `Ubah Harga Keyboard`) |
| 03 | Failed | *Strict mode violation*: `getByLabel('Harga')` cocok dengan 3 elemen (input harga dan tombol `Ubah Harga`), lalu `getByRole('cell', { name: productName })` cocok dengan 2 elemen |
| 04 | Failed | Awalnya gagal di *strict mode violation* `getByLabel('Harga')`, lalu gagal di assertion `getByRole('alert')` karena teks yang muncul `"Gagal menyimpan produk"` (bukan `"Nama produk wajib diisi"`) |
| 05 | Skipped | Skenario latihan mandiri perubahan harga produk belum dilengkapi (masih `TODO` / skipped) |

## 3. Investigasi kasus 04
- **Gejala:** Saat form dikirim dengan nama produk kosong dan harga diisi, alert hanya menampilkan `"Gagal menyimpan produk"`, bukan `"Nama produk wajib diisi"`.
- **Penyebab:**
  1. Pada `public/app.js`, belum ada validasi nama produk kosong di sisi browser sebelum mengirim request ke server.
  2. Saat server merespons gagal (`!response.ok`), kode UI hanya menampilkan teks statis `"Gagal menyimpan produk"` tanpa membaca pesan error JSON dari server.
- **Lokasi kode:** `public/app.js` (pada event listener `submit` di `#form`).
- **Perbaikan:**
  1. Menambahkan validasi nama kosong di sisi browser sebelum `fetch`:
     ```js
     if (!name) {
       error.textContent = 'Nama produk wajib diisi';
       return;
     }
     ```
  2. Memperbarui blok `if (!response.ok)` agar membaca pesan error JSON dari server (`data.error || data.message || 'Gagal menyimpan produk'`).
  3. Menambahkan `{ exact: true }` pada locator Playwright di `tests/products.spec.ts` untuk menghindari *strict mode violation*.
- **Bukti hasil tes ulang:** Skenario 04 berubah menjadi **Passed** (`496ms`) dan seluruh 5 skenario tes berhasil (`5 passed, 0 failed, 0 skipped`).

## 4. Skenario 05
- **Langkah pengujian yang ditulis:**
  1. Membuka halaman utama (`await page.goto("/")`).
  2. Mendaftarkan listener `page.once("dialog", ...)` untuk menerima dialog `prompt()` dengan harga baru `"250000"`.
  3. Mengklik tombol `getByRole("button", { name: "Ubah Harga Keyboard", exact: true })`.
  4. Memastikan harga baru tampil pada tabel produk.
- **Assertion yang digunakan:**
  ```ts
  await expect(page.getByRole("cell", { name: /Rp\s*250\.000/ })).toBeVisible();

## 5. Refleksi
- **Unit testing** memeriksa fungsi kecil dan logika kode secara terpisah (misalnya hitung total atau validasi harga) tanpa membuka browser, sehingga prosesnya cepat.
- **Browser E2E testing** (seperti Playwright) menguji alur lengkap aplikasi dari sudut pandang pengguna nyata di dalam browser—mulai dari membuka halaman, mengisi formulir, mengeklik tombol, hingga memastikan hasil nyata tampil di layar.
- **Kesimpulan:** Keduanya saling melengkapi karena unit test bisa lulus sementara interaksi tombol atau tampilan UI di browser tetap bermasalah.