// section hero — headline, deskripsi singkat, tombol cta

export default function Hero() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          {/* badge */}
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
            Islamic Book Collection
          </span>

          {/* headline */}
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
            Discover Books That{" "}
            <span className="text-emerald-600">Enrich Your Life</span>
          </h1>

          {/* deskripsi */}
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-xl">
            Jelajahi koleksi buku Islam, cerita anak, dan materi edukasi pilihan
            kami. Konten berkualitas untuk semua usia.
          </p>

          {/* tombol cta */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-block bg-emerald-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Lihat Katalog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
