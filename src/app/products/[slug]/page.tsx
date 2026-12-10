
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import { getProductBySlug, formatPrice } from "@/data/products";
import AddToCartButton from "@/components/products/AddToCartButton";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#101010] px-5 py-12 text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/#products"
            className="text-sm text-gray-400 transition hover:text-red-500"
          >
            ← Back to Laptops
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Product Image */}
            <div className="relative flex min-h-[350px] items-center justify-center bg-[#191919] md:min-h-[500px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-8"
              />
            </div>

            {/* Product Information */}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                {product.series}
              </p>

              <h1 className="mt-4 text-4xl font-black uppercase leading-tight md:text-5xl">
                {product.name}
              </h1>

              <p className="mt-3 text-sm text-gray-500">
                Model: {product.modelNumber}
              </p>

              <p className="mt-6 leading-7 text-gray-400">
                {product.description}
              </p>

              <div className="mt-8 border-y border-white/10 py-6">
                <p className="text-sm text-gray-500">
                  Reference Price
                </p>

                <p className="mt-2 text-3xl font-bold text-white">
                  {formatPrice(product.price)}
                </p>
              </div>

              {/* Specifications */}
              <div className="mt-8">
                <h2 className="text-lg font-bold uppercase">
                  Full Specifications
                </h2>

                <div className="mt-5 divide-y divide-white/10">
                  {[
                    ["Model Number", product.modelNumber],
                    ["Operating System", product.operatingSystem],
                    ["Processor", product.processor],
                    ["Graphics Card", product.graphics],
                    ["RAM", `${product.memory} ${product.memoryType}`],
                    ["Storage", product.storage],
                    ["Display", product.display],
                    ["Resolution", product.displayResolution],
                    ["Panel Type", product.displayType],
                    ["Refresh Rate", product.refreshRate],
                    ["Battery", product.battery],
                    ["Weight", product.weight],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-5 py-4"
                    >
                      <span className="shrink-0 text-sm text-gray-500">
                        {label}
                      </span>

                      <span className="text-right text-sm font-medium text-white">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <div className="mt-8">
                <AddToCartButton product={product} />

                <p className="mt-3 text-center text-xs text-gray-500">
                  Reference pricing only. Availability to be confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#101010] p-8 text-white">
          Loading product...
        </main>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
