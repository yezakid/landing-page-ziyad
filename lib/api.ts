import type { ApiResponse } from "@/types/product";

const BASE_URL = "https://api-dev.ziyadbooks.com/api/v1/ecommerce";
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxNiIsImVtYWlsIjoiZXNwbG9yYW1lZGlhQGdtYWlsLmNvbSIsImlhdCI6MTc3NTAwMzYwMCwiZXhwIjoxNzc1MTMzMjAwfQ.QUJXtxQMd8FSQ38B1LTncQ2dgNQd_8Tv1YPB121u7W4";

// ambil produk dengan pagination, default ke halaman 1
export async function getProducts(page = 1): Promise<ApiResponse> {
  const res = await fetch(
    `${BASE_URL}/auth/products/all/category?page=${page}&limit=12`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      // jangan cache di server supaya datanya selalu baru
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error(`Gagal mengambil produk: ${res.status}`);
  }

  return res.json();
}

// helper format harga rupiah
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}
