// halaman utama — baca ?page= dari url lalu kirim ke grid produk

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  return (
    <main>
      <Navbar />
      <Hero />
      <ProductGrid page={page} />
      <Footer />
    </main>
  );
}
