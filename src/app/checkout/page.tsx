
"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import { formatPrice } from "@/data/products";
import { useCartStore } from "@/store/cart";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const hydrated = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.persist.hasHydrated(),
    () => false
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (items.length === 0) return;

    clearCart();
    setOrderPlaced(true);
  }

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#101010] px-5 py-12 text-white md:px-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-black uppercase md:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-gray-400">
            Complete your information to place your order.
          </p>

          {!hydrated ? (
            <p className="mt-10 text-gray-400">Loading checkout...</p>
          ) : orderPlaced ? (
            <div className="mt-10 border border-white/10 bg-[#191919] p-8 text-center md:p-12">
              <div className="text-5xl text-green-500">✓</div>

              <h2 className="mt-5 text-2xl font-black uppercase">
                Order Placed Successfully!
              </h2>

              <p className="mt-4 text-gray-400">
                Thank you, {name}. Your demonstration order has been completed.
              </p>

              <p className="mt-3 text-sm text-gray-500">
                No real payment was processed and no order was sent to a
                database.
              </p>

              <Link
                href="/"
                className="mt-8 inline-block bg-red-600 px-8 py-4 text-sm font-bold uppercase hover:bg-red-700"
              >
                Return to Home
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-10 border border-white/10 bg-[#191919] p-10 text-center">
              <h2 className="text-xl font-bold">
                Your shopping cart is empty.
              </h2>

              <p className="mt-3 text-gray-400">
                Add a laptop before proceeding to checkout.
              </p>

              <Link
                href="/#products"
                className="mt-6 inline-block bg-red-600 px-8 py-3 text-sm font-bold uppercase hover:bg-red-700"
              >
                Browse Laptops
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]"
            >
              <div className="space-y-8">
                <section className="border border-white/10 bg-[#191919] p-6 md:p-8">
                  <h2 className="text-lg font-bold uppercase">
                    Customer Information
                  </h2>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09XX XXX XXXX"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>
                  </div>
                </section>

                <section className="border border-white/10 bg-[#191919] p-6 md:p-8">
                  <h2 className="text-lg font-bold uppercase">
                    Shipping Address
                  </h2>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House number, street, barangay"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        City / Municipality
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter your city"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-gray-400">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="Enter postal code"
                        className="w-full border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none focus:border-red-500"
                      />
                    </div>
                  </div>
                </section>

                <section className="border border-white/10 bg-[#191919] p-6 md:p-8">
                  <h2 className="text-lg font-bold uppercase">
                    Payment Method
                  </h2>

                  <div className="mt-5 space-y-4">
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="Cash on Delivery"
                        checked={payment === "Cash on Delivery"}
                        onChange={(e) => setPayment(e.target.value)}
                        className="accent-red-600"
                      />
                      <span>Cash on Delivery</span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="Online Payment (Demo)"
                        checked={payment === "Online Payment (Demo)"}
                        onChange={(e) => setPayment(e.target.value)}
                        className="accent-red-600"
                      />
                      <span>Online Payment (Demo Only)</span>
                    </label>
                  </div>

                  <p className="mt-5 text-xs leading-5 text-gray-500">
                    Online payment is for demonstration purposes only.
                    No actual transaction will occur.
                  </p>
                </section>
              </div>

              <aside className="h-fit border border-white/10 bg-[#191919] p-6">
                <h2 className="text-lg font-bold uppercase">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium">{item.product.name}</p>
                        <p className="mt-1 text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <span className="shrink-0 text-gray-300">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Shipping</span>
                    <span>To be confirmed</span>
                  </div>

                  <div className="flex justify-between border-t border-white/10 pt-5">
                    <span className="font-bold">Total</span>
                    <span className="text-xl font-bold">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full bg-red-600 px-5 py-4 text-sm font-bold uppercase hover:bg-red-700"
                >
                  Place Order
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                  Demonstration checkout. No real payment or order processing.
                </p>

                <Link
                  href="/cart"
                  className="mt-5 block text-center text-sm text-gray-400 hover:text-white"
                >
                  ← Return to Cart
                </Link>
              </aside>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
