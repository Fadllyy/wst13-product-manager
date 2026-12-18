const form = document.querySelector('#form');
const rows = document.querySelector('#products');
const error = document.querySelector('#error');
const success = document.querySelector('#success');

async function loadProducts() {
  const response = await fetch('/api/products');
  if (!response.ok) throw new Error('Gagal memuat produk');
  const products = await response.json();
  rows.replaceChildren();
  for (const product of products) {
    const tr = document.createElement('tr');
    const nameCell = document.createElement('td');
    nameCell.textContent = product.name;
    const priceCell = document.createElement('td');
    priceCell.textContent = `Rp${Number(product.price).toLocaleString('id-ID')}`;
    const action = document.createElement('td');
    const button = document.createElement('button');
    button.textContent = 'Ubah Harga';
    button.className = 'secondary';
    button.setAttribute('aria-label', `Ubah Harga ${product.name}`);
    button.onclick = async () => {
      const raw = prompt(`Harga baru untuk ${product.name}:`, String(product.price));
      if (raw === null) return;
      const next = Number(raw);
      if (!Number.isInteger(next) || next < 0) {
        error.textContent = 'Harga tidak valid';
        return;
      }
      await fetch(`/api/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: next })
      });
      await loadProducts();
    };
    action.append(button);
    tr.append(nameCell, priceCell, action);
    rows.append(tr);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  error.textContent = '';
  success.textContent = '';

  const name = document.querySelector('#name').value.trim();
  const price = Number(document.querySelector('#price').value);

  if (!name) {
    error.textContent = 'Nama produk wajib diisi';
    return;
  }

  if (!Number.isInteger(price) || price < 0) {
    error.textContent = 'Harga tidak valid';
    return;
  }

  const response = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    error.textContent = data.error || data.message || 'Gagal menyimpan produk';
    return;
  }

  success.textContent = 'Produk berhasil disimpan';
  form.reset();
  await loadProducts();
});

loadProducts().catch(() => {
  error.textContent = 'Aplikasi tidak dapat mengambil data';
});