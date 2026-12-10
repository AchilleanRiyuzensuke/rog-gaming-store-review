
"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import { formatPrice } from "@/data/products";
import { useCartStore } from "@/store/cart";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const hydrated = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.persist.hasHydrated(),
    () => false
  );

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#101010] px-5 py-12 text-white md:px-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-black uppercase md:text-4xl">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-400">
            Review your selected gaming laptops.
          </p>

          {!hydrated ? (
            <p className="mt-10 text-gray-400">Loading cart...</p>
          ) : items.length === 0 ? (
            <div className="mt-10 border border-white/10 bg-[#191919] p-10 text-center">
              <h2 className="text-xl font-bold">Your cart is empty.</h2>
              <p className="mt-3 text-gray-400">
                You havent added any laptops yet.
              </p>
              <Link
                href="/#products"
                className="mt-6 inline-block bg-red-600 px-8 py-3 text-sm font-bold uppercase hover:bg-red-700"
              >
                Browse Laptops
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
              <div className="space-y-5">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex flex-col gap-5 border border-white/10 bg-[#191919] p-5 sm:flex-row"
                  >
                    <div className="relative h-40 w-full shrink-0 sm:w-48">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="192px"
                        className="object-contain"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-center">
                      <h2 className="text-lg font-bold">
                        {item.product.name}
                      </h2>

                      <p className="mt-2 text-sm text-gray-400">
                        {formatPrice(item.product.price)}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <div className="flex items-center border border-white/20">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="px-4 py-2 hover:bg-white/10 disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="min-w-10 text-center">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="px-4 py-2 hover:bg-white/10"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="text-sm text-red-500 hover:text-red-400"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center font-bold sm:justify-end">
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <aside className="h-fit border border-white/10 bg-[#191919] p-6">
                <h2 className="text-lg font-bold uppercase">
                  Order Summary
                </h2>

                <div className="mt-6 flex justify-between text-sm text-gray-400">
                  <span>Products</span>
                  <span>
                    {items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>

                <div className="mt-5 flex justify-between border-t border-white/10 pt-5">
                  <span className="font-bold">Total</span>
                  <span className="text-xl font-bold">
                    {formatPrice(total)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-7 block bg-red-600 px-5 py-4 text-center text-sm font-bold uppercase hover:bg-red-700"
                >
                  Proceed to Checkout
                </Link>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-4 w-full text-sm text-gray-500 hover:text-red-500"
                >
                  Clear Cart
                </button>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
