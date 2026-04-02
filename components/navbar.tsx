// navbar sticky di bagian atas halaman

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Ziyad<span className="text-emerald-600">Books</span>
            </span>
          </Link>

          {/* tautan navigasi */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#products"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Katalog
            </Link>
            <Link
              href="#footer"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Kontak
            </Link>
          </nav>

          {/* tombol cta */}
          <a
            href="#products"
            className="text-sm font-medium bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </div>
    </header>
  );
}
