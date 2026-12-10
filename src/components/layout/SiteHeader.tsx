
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useCartStore } from "@/store/cart";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = useSyncExternalStore(
    useCartStore.subscribe,
    () =>
      useCartStore
        .getState()
        .items.reduce((total, item) => total + item.quantity, 0),
    () => 0
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101010]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center"
          onClick={closeMenu}
        >
          <Image
            src="/images/logos/store-logo.jpg"
            alt="ROG Store"
            width={150}
            height={55}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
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

        {/* Cart and Desktop Shop Button */}
        <div className="flex items-center gap-5">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-red-500"
            onClick={closeMenu}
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

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:border-red-500 hover:text-red-500 md:hidden"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#101010] px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm font-medium text-gray-300">
            <Link
              href="/"
              onClick={closeMenu}
              className="transition hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/#products"
              onClick={closeMenu}
              className="transition hover:text-white"
            >
              Laptops
            </Link>

            <Link
              href="/#why-rog"
              onClick={closeMenu}
              className="transition hover:text-white"
            >
              Why ROG
            </Link>

            <Link
              href="/#products"
              onClick={closeMenu}
              className="w-fit bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
            >
              Shop Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
