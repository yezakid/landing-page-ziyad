import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZiyadBooks — Islamic Book Catalog",
  description:
    "Jelajahi koleksi buku Islami, cerita anak, dan materi edukasi pilihan untuk semua usia.",
  keywords: ["buku islami", "buku anak", "quran", "buku edukasi", "ziyad"],
  openGraph: {
    title: "ZiyadBooks — Katalog Buku Islami",
    description: "Buku Islami berkualitas dan materi edukasi pilihan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      {/* abaikan warning hydration dari extension browser */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
