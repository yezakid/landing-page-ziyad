// simple footer — links, brand name, copyright

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* brand */}
          <div>
            <p className="text-white font-bold text-lg mb-3">
              Ziyad<span className="text-emerald-500">Books</span>
            </p>
            <p className="text-sm leading-relaxed">
              Your trusted source for quality Islamic books and educational
              content.
            </p>
          </div>

          {/* quick links */}
          <div>
            <p className="text-white text-sm font-semibold mb-4 uppercase tracking-wide">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Katalog
                </a>
              </li>
            </ul>
          </div>

          {/* kontak */}
          <div>
            <p className="text-white text-sm font-semibold mb-4 uppercase tracking-wide">
              Kontak
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:info@ziyadbooks.com"
                  className="hover:text-white transition-colors"
                >
                  info@ziyadbooks.com
                </a>
              </li>
              <li>
                <a
                  href="https://ziyadbooks.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  ziyadbooks.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="border-t border-gray-800 pt-6 text-xs text-center">
          &copy; {year} ZiyadBooks. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
