"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

type AddToCartButtonProps = {
  slug: string;
  className?: string;
  label?: string;
  showQty?: boolean;
};

export function AddToCartButton({
  slug,
  className,
  label = "Add to Cart",
  showQty = true,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className ?? ""}`}>
      {showQty ? (
        <div className="inline-flex items-center border border-border bg-surface">
          <button
            type="button"
            className="inline-flex min-h-12 min-w-11 items-center justify-center text-foreground hover:bg-background"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="min-w-10 text-center text-base font-medium">{qty}</span>
          <button
            type="button"
            className="inline-flex min-h-12 min-w-11 items-center justify-center text-foreground hover:bg-background"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => addItem(slug, qty)}
        className="inline-flex min-h-12 flex-1 items-center justify-center bg-accent px-6 text-sm font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent-hover sm:flex-none"
      >
        {label}
      </button>
    </div>
  );
}
