# Panduan Praktikum — Pertemuan 13

## Istilah
- **Browser automation**: menjalankan tindakan browser memakai program.
- **End-to-end (E2E)**: menguji alur pemakaian aplikasi dari tampilan sampai hasil.
- **Locator**: cara menemukan elemen (tombol, input, teks) di halaman.
- **Assertion**: pernyataan hasil yang diharapkan, misalnya `toBeVisible()`.
- **Trace**: rekaman langkah pengujian saat gagal.

## Checklist
- [ ] Docker Desktop aktif
- [ ] `docker compose ps` menunjukkan layanan sehat/berjalan
- [ ] Browser membuka `http://localhost:3000`
- [ ] `bunx playwright test` telah dijalankan
- [ ] Screenshot atau trace kegagalan #04 dibaca
- [ ] Bug antarmuka pada `public/app.js` diperbaiki
- [ ] Skenario #05 ditulis dan dapat lulus
- [ ] Hasil akhir disertakan di laporan

## Pertanyaan investigasi
1. Apa perbedaan kegagalan assertion dengan gagal membuka aplikasi?
2. Mengapa klik Simpan saja belum membuktikan produk benar-benar ditambahkan?
3. Mengapa selector berdasarkan label biasanya lebih stabil dibanding selector CSS yang bergantung pada struktur halaman?
4. Mengapa pengujian E2E dapat lebih lambat dibanding unit test?
5. Bagaimana cara mencegah data test yang dibuat berkali-kali saling bertabrakan?

## Tantangan tambahan (opsional)
- Buat tes harga negatif.
- Buat tes pesan berhasil tersimpan.
- Jalankan tes pada CI GitHub Actions dan baca laporan sebagai artefak.
