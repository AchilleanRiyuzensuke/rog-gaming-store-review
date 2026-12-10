
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden border border-white/10 bg-[#181818] transition duration-300 hover:-translate-y-1 hover:border-red-600/60">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#202020]">
          {product.featured && (
            <span className="absolute left-4 top-4 z-10 bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              Featured
            </span>
          )}

          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-red-500">
            {product.series}
          </p>

          <h3 className="text-lg font-bold text-white">
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-400">
            {product.description}
          </p>

          <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-gray-400">
            <p>
              <span className="text-gray-500">Processor:</span>{" "}
              {product.processor}
            </p>
            <p>
              <span className="text-gray-500">Graphics:</span>{" "}
              {product.graphics}
            </p>
            <p>
              <span className="text-gray-500">Storage:</span>{" "}
              {product.storage}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500">Starting at</p>
              <p className="mt-1 text-lg font-bold text-white">
                {formatPrice(product.price)}
              </p>
            </div>

            <span className="text-sm font-bold text-red-500 transition group-hover:text-red-400">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
