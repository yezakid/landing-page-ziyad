"use client";

// kontrol paginasi — navigasi berbasis link dengan param ?page=

import Link from "next/link";

type Props = {
  currentPage: number;
  lastPage: number;
  total: number;
};

export default function Pagination({ currentPage, lastPage, total }: Props) {
  // buat url halaman
  const pageUrl = (page: number) => `?page=${page}#products`;

  // generate nomor halaman — tampilkan halaman pertama, terakhir, dan window di sekitar halaman aktif
  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    const delta = 2;

    const range = {
      start: Math.max(2, currentPage - delta),
      end: Math.min(lastPage - 1, currentPage + delta),
    };

    pages.push(1);

    if (range.start > 2) pages.push("...");
    for (let i = range.start; i <= range.end; i++) pages.push(i);
    if (range.end < lastPage - 1) pages.push("...");

    if (lastPage > 1) pages.push(lastPage);

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      {/* info halaman */}
      <p className="text-sm text-gray-400">
        Halaman {currentPage} dari {lastPage} &mdash; {total} produk
      </p>

      {/* tombol halaman */}
      <div className="flex items-center gap-1 flex-wrap justify-center">
        {/* sebelumnya */}
        {currentPage > 1 ? (
          <Link
            href={pageUrl(currentPage - 1)}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Sebelumnya
          </Link>
        ) : (
          <span className="px-3 py-2 text-sm rounded-lg border border-gray-100 text-gray-300 cursor-not-allowed">
            Sebelumnya
          </span>
        )}

        {/* nomor halaman */}
        {pages.map((page, idx) =>
          page === "..." ? (
            <span key={`dots-${idx}`} className="px-3 py-2 text-sm text-gray-400">
              ...
            </span>
          ) : (
            <Link
              key={page}
              href={pageUrl(page as number)}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                page === currentPage
                  ? "bg-emerald-600 text-white border-emerald-600 font-semibold"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {page}
            </Link>
          )
        )}

        {/* berikutnya */}
        {currentPage < lastPage ? (
          <Link
            href={pageUrl(currentPage + 1)}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Berikutnya
          </Link>
        ) : (
          <span className="px-3 py-2 text-sm rounded-lg border border-gray-100 text-gray-300 cursor-not-allowed">
            Berikutnya
          </span>
        )}
      </div>
    </div>
  );
}
