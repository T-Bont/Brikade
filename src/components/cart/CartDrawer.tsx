"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice, getProduct } from "@/lib/products";
import { commerce, formatMoney } from "@/lib/site";

export function CartDrawer() {
  const {
    lines,
    drawerOpen,
    closeDrawer,
    setQty,
    removeItem,
    subtotal,
    amountToFreeShipping,
    itemCount,
  } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState("");

  async function checkout() {
    setError("");
    setCheckingOut(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((line) => ({ slug: line.slug, qty: line.qty })),
        }),
      });
      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout.");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to start checkout.",
      );
      setCheckingOut(false);
    }
  }

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true">
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        aria-label="Close cart"
        onClick={closeDrawer}
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
            Cart ({itemCount})
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors hover:text-accent"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-muted leading-relaxed">
              Your cart is empty.{" "}
              <Link
                href="/products/sturmtiger"
                onClick={closeDrawer}
                className="text-accent underline decoration-accent/40 underline-offset-4"
              >
                Shop the Sturmtiger
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => {
                const product = getProduct(line.slug);
                if (!product) return null;
                return (
                  <li key={line.slug} className="flex gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-background">
                      <Image
                        src={product.listingImage.src}
                        alt={product.listingImage.alt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeDrawer}
                        className="font-display text-lg font-semibold uppercase tracking-wide text-foreground hover:text-accent"
                      >
                        {product.title}
                      </Link>
                      <p className="mt-1 text-sm text-accent">
                        {formatPrice(product.price)}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-foreground hover:bg-background"
                            onClick={() => setQty(line.slug, line.qty - 1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-sm">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-foreground hover:bg-background"
                            onClick={() => setQty(line.slug, line.qty + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-sm text-muted underline underline-offset-4 hover:text-accent"
                          onClick={() => removeItem(line.slug)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-border px-5 py-5">
          {lines.length > 0 ? (
            <>
              {amountToFreeShipping > 0 ? (
                <p className="mb-3 text-sm text-muted">
                  Add {formatMoney(amountToFreeShipping)} more for free
                  shipping.
                </p>
              ) : (
                <p className="mb-3 text-sm text-olive">
                  You&apos;ve unlocked free shipping.
                </p>
              )}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm uppercase tracking-wide text-muted">
                  Subtotal
                </span>
                <span className="font-display text-xl font-semibold text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mb-4 text-xs text-muted">
                Shipping calculated at checkout (US &amp; Canada). Free over{" "}
                {formatMoney(commerce.freeShippingThreshold)}.
              </p>
              {error ? (
                <p className="mb-3 rounded-sm border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
                  {error}
                </p>
              ) : null}
              <button
                type="button"
                disabled={checkingOut}
                onClick={checkout}
                className="inline-flex min-h-12 w-full items-center justify-center bg-accent px-6 text-sm font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {checkingOut ? "Redirecting…" : "Checkout with Stripe"}
              </button>
            </>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
