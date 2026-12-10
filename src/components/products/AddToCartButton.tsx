
"use client";

import { useCartStore } from "@/store/cart";
import type { Product } from "@/types/product";
import { useState } from "react";

type Props = {
  product: Product;
};

export default function AddToCartButton({ product }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1800);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className="w-full bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
    >
      {added ? "Added to Cart ✓" : "Add to Cart"}
    </button>
  );
}
