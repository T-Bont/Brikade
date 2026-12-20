"use client";

import { useEffect, useRef, useState } from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { formatPrice } from "@/lib/products";

type StickyMobileCartBarProps = {
  slug: string;
  price: number;
  compareAtPrice?: number;
  buyBoxId: string;
};

export function StickyMobileCartBar({
  slug,
  price,
  compareAtPrice,
  buyBoxId,
}: StickyMobileCartBarProps) {
  const [visible, setVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const target = document.getElementById(buyBoxId);
    if (!target) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observerRef.current.observe(target);
    return () => observerRef.current?.disconnect();
  }, [buyBoxId]);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold text-accent">
            {formatPrice(price)}
          </p>
          {compareAtPrice != null ? (
            <p className="text-xs text-muted line-through">
              {formatPrice(compareAtPrice)}
            </p>
          ) : null}
        </div>
        <div className="ml-auto flex-1">
          <AddToCartButton slug={slug} showQty={false} label="Add to Cart" />
        </div>
      </div>
    </div>
  );
}
