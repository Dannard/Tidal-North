"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";

type AddToCartButtonProps = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  size?: string;
};

export function AddToCartButton({ productId, slug, name, image, unitPrice, size }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => {
        addItem({
          productId,
          slug,
          name,
          image,
          unitPrice,
          currency: "USD",
          size,
        });

        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      className="bg-seafoam px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink"
    >
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}
