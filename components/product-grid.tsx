// server component — ambil data dan render grid produk

import { getProducts } from "@/lib/api";
import type { Product } from "@/types/product";
import ProductCard from "./product-card";
import Pagination from "./pagination";

type Props = {
  page: number;
};

export default async function ProductGrid({ page }: Props) {
  let products: Product[] = [];
  let total = 0;
  let lastPage = 1;
  let error: string | null = null;

  try {
    const res = await getProducts(page);

    if (!res.status) {
      throw new Error(res.message || "API mengembalikan error");
    }

    if (res.data) {
      products = res.data.data;
      total = res.data.total;
      lastPage = res.data.last_page;
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Terjadi kesalahan";
  }

  // tampilkan pesan error
  if (error) {
    return (
      <section id="products" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center py-20 gap-2">
            <p className="text-gray-400 text-sm">Gagal memuat produk</p>
            <p className="text-gray-300 text-xs">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  // tidak ada produk
  if (products.length === 0) {
    return (
      <section id="products" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center py-20">
            <p className="text-gray-400 text-sm">Produk tidak tersedia</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* section header */}
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Katalog Kami
          </h2>
          <p className="text-gray-500 text-sm">
            Menampilkan {products.length} dari {total} produk
          </p>
        </div>

        {/* grid produk — 1 kolom mobile, 2-3 tablet, 4 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* pagination */}
        <Pagination currentPage={page} lastPage={lastPage} total={total} />
      </div>
    </section>
  );
}
