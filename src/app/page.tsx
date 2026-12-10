
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#101010] text-white">
        {/* Hero Section */}
        <section className="relative flex min-h-[540px] items-center overflow-hidden md:min-h-[620px]">
          <Image
            src="/images/banner/gaming-banner.jpg"
            alt="Gaming laptop collection"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/65" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 md:px-8">
            <div className="max-w-2xl">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
                Republic of Gamers
              </p>

              <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight md:text-7xl">
                Dominate
                <br />
                Every
                <span className="text-red-600"> Game.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-gray-300 md:text-lg">
                Discover powerful gaming laptops engineered for
                performance, precision, and competitive play.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="#products"
                  className="bg-red-600 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-700"
                >
                  Explore Laptops →
                </Link>

                <Link
                  href="#why-rog"
                  className="border border-white/40 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
                >
                  Discover ROG
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-red-600" />
        </section>

        {/* Store Highlights */}
        <section className="border-b border-white/10 bg-[#171717]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-8">
            <div className="py-4 text-center sm:py-2">
              <p className="font-bold uppercase tracking-wider">
                Powerful Performance
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Hardware built for gaming
              </p>
            </div>

            <div className="py-4 text-center sm:py-2">
              <p className="font-bold uppercase tracking-wider">
                Premium Displays
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Immersive visual experiences
              </p>
            </div>

            <div className="py-4 text-center sm:py-2">
              <p className="font-bold uppercase tracking-wider">
                ROG Collection
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Explore the gaming lineup
              </p>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section
          id="products"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 md:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                Find Your Weapon
              </p>

              <h2 className="text-3xl font-black uppercase tracking-tight md:text-4xl">
                Featured Laptops
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                Explore gaming machines designed for high performance,
                portability, and immersive gameplay.
              </p>
            </div>

            <p className="text-sm text-gray-500">
              {featuredProducts.length} products available
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Why ROG */}
        <section
          id="why-rog"
          className="border-t border-white/10 bg-[#171717] px-5 py-20 md:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
              Beyond Gaming
            </p>

            <h2 className="max-w-2xl text-3xl font-black uppercase md:text-5xl">
              Built for those who demand more.
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
              From competitive gaming to demanding creative work,
              explore a collection of laptops designed to deliver
              powerful performance and distinctive design.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#101010] px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-gray-500 sm:flex-row">
            <p>© 2026 ROG Store. All rights reserved.</p>
            <p>Gaming performance starts here.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
