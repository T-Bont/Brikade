"use client";

import { useEffect } from "react";
import { useCart } from "@/components/cart/CartProvider";

export function ClearCartOnSuccess() {
  const { clearCart, ready } = useCart();

  useEffect(() => {
    if (ready) clearCart();
  }, [ready, clearCart]);

  return null;
}
