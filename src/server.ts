import { SQL } from "bun";

const db = new SQL({
  adapter: "mysql",
  hostname: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? "3306"),
  database: process.env.DB_NAME ?? "product_lab",
  username: process.env.DB_USER ?? "labuser",
  password: process.env.DB_PASSWORD ?? "",
  // Hanya untuk jaringan Docker latihan lokal. Produksi gunakan TLS.
  allowPublicKeyRetrieval: true,
});

async function prepare() {
  await db`CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    price INT NOT NULL
  )`;
  const result = await db`SELECT COUNT(*) AS total FROM products`;
  if (Number(result[0]?.total) === 0) {
    await db`INSERT INTO products (name, price) VALUES ('Keyboard', 150000), ('Mouse', 75000)`;
  }
}

function response(data: unknown, status = 200) {
  return Response.json(data, { status });
}

await prepare();

const port = Number(process.env.PORT ?? "3000");
Bun.serve({
  hostname: "0.0.0.0",
  port,
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/api/products" && request.method === "GET") {
      return response(await db`SELECT id, name, price FROM products ORDER BY id`);
    }
    if (url.pathname === "/api/products" && request.method === "POST") {
      let body: Record<string, unknown>;
      try { body = await request.json(); } catch { return response({ error: "JSON tidak valid" }, 400); }
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const price = Number(body.price);
      if (!name || name.length > 120 || !Number.isInteger(price) || price < 0) {
        return response({ error: "Nama dan harga harus valid" }, 400);
      }
      await db`INSERT INTO products (name, price) VALUES (${name}, ${price})`;
      return response({ ok: true }, 201);
    }
    const edit = url.pathname.match(/^\/api\/products\/(\d+)$/);
    if (edit && request.method === "PUT") {
      const id = Number(edit[1]);
      let body: Record<string, unknown>;
      try { body = await request.json(); } catch { return response({ error: "JSON tidak valid" }, 400); }
      const price = Number(body.price);
      if (!Number.isInteger(price) || price < 0) return response({ error: "Harga tidak valid" }, 400);
      await db`UPDATE products SET price = ${price} WHERE id = ${id}`;
      return response({ ok: true });
    }
    if (url.pathname === "/health") return response({ status: "ok" });
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(Bun.file("public/index.html"), { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    if (url.pathname === "/app.js") {
      return new Response(Bun.file("public/app.js"), { headers: { "Content-Type": "application/javascript; charset=utf-8" } });
    }
    return new Response("Tidak ditemukan", { status: 404 });
  }
});
console.log(`Product Manager: http://localhost:${port}`);
