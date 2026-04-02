"use client";

// product card — pakai image_url dan final_price dari api
// komponen client supaya bisa handle gambar rusak dengan useState

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/types/product";

type Props = {
  product: Product;
};

// gambar fallback kalau url produk gagal dimuat
const FALLBACK_IMAGE = "https://placehold.co/400x500/f3f4f6/9ca3af?text=Gambar+Kosong";

export default function ProductCard({ product }: Props) {
  const [imgSrc, setImgSrc] = useState(product.image_url || FALLBACK_IMAGE);

  const hasDiscount = Number(product.diskon) > 0 && product.final_price < product.price;

  return (
    <article className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* gambar produk */}
      <div className="relative aspect-3/4 bg-gray-50 overflow-hidden">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />

        {/* badge diskon */}
        {hasDiscount && (
          <span className="absolute top-2 left-2 text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">
            -{product.diskon}%
          </span>
        )}

        {/* badge preorder */}
        {product.preorder && (
          <span className="absolute top-2 right-2 text-xs font-semibold text-white bg-amber-500 px-2 py-0.5 rounded-full">
            PO
          </span>
        )}
      </div>

      {/* card content */}
      <div className="p-4">
        {/* indikator stok habis */}
        {product.sisastok === 0 && (
          <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
            Habis
          </span>
        )}

        {/* judul produk */}
        <h3 className="mt-2 text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* harga */}
        <div className="mt-3 flex flex-col gap-0.5">
          <span className="text-base font-bold text-gray-900">
            {product.final_price_formatted}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {product.price_formatted}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
