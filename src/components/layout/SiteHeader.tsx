
"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useCartStore } from "@/store/cart";

export default function SiteHeader() {
  const cartCount = useSyncExternalStore(
    useCartStore.subscribe,
    () =>
      useCartStore
        .getState()
        .items.reduce((total, item) => total + item.quantity, 0),
    () => 0
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101010]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logos/store-logo.jpg"
            alt="ROG Store"
            width={150}
            height={55}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-9 text-sm font-medium text-gray-300 md:flex">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>

          <Link href="/#products" className="transition hover:text-white">
            Laptops
          </Link>

          <Link href="/#why-rog" className="transition hover:text-white">
            Why ROG
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-red-500"
          >
            Cart

            <span className="flex h-6 min-w-6 items-center justify-center bg-red-600 px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          </Link>

          <Link
            href="/#products"
            className="hidden bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 sm:inline-block"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </header>
  );
}
