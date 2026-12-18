import { test, expect } from "@playwright/test";

// Gunakan nama unik agar pengujian berulang tidak bertabrakan dengan data sebelumnya.
const unique = () => `Keyboard-${Date.now()}-${Math.floor(Math.random()*10000)}`;

test("01: halaman Product Manager berhasil dibuka", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Product Manager" })).toBeVisible();
});

test("02: daftar produk awal tampil", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("cell", { name: "Keyboard", exact: true })).toBeVisible();
});

test("03: pengguna dapat menambah produk", async ({ page }) => {
  const productName = unique();
  await page.goto("/");
  await page.getByLabel("Nama Produk").fill(productName);
  await page.getByLabel("Harga", { exact: true }).fill("150000");
  await page.getByRole("button", { name: "Simpan Produk" }).click();
  await expect(page.getByRole("cell", { name: productName, exact: true })).toBeVisible();
});

test("04: nama kosong harus ditolak dengan pesan yang jelas", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Nama Produk").fill("");
  await page.getByLabel("Harga", { exact: true }).fill("50000");
  await page.getByRole("button", { name: "Simpan Produk" }).click();
  // SENGAJA GAGAL: server menolak, namun UI belum menampilkan pesan spesifik.
  await expect(page.getByRole("alert")).toContainText("Nama produk wajib diisi");
});

test("05: latihan mandiri - perubahan harga produk", async ({ page }) => {
  await page.goto("/");

  // Tangani dialog prompt() saat tombol Ubah Harga diklik
  page.once("dialog", async (dialog) => {
    await dialog.accept("250000");
  });

  // Klik tombol Ubah Harga untuk produk Keyboard
 await page.getByRole("button", { name: "Ubah Harga Keyboard", exact: true }).click();

  // Pastikan harga baru tampil di tabel (format Rupiah Indonesia)
  await expect(page.getByRole("cell", { name: /Rp\s*250\.000/ })).toBeVisible();
});
