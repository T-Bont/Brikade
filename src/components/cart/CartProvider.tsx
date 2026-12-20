"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct } from "@/lib/products";
import { commerce } from "@/lib/site";

const STORAGE_KEY = "brikade-cart-v1";

export type CartLine = {
  slug: string;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  ready: boolean;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  amountToFreeShipping: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function normalizeLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const map = new Map<string, number>();
  for (const item of raw) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof (item as CartLine).slug !== "string" ||
      typeof (item as CartLine).qty !== "number"
    ) {
      continue;
    }
    const slug = (item as CartLine).slug;
    if (!getProduct(slug)) continue;
    const qty = Math.max(0, Math.min(99, Math.floor((item as CartLine).qty)));
    if (qty <= 0) continue;
    map.set(slug, (map.get(slug) ?? 0) + qty);
  }
  return [...map.entries()].map(([slug, qty]) => ({ slug, qty }));
}

function readStoredCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return normalizeLines(JSON.parse(stored) as unknown);
  } catch {
    return [];
  }
}

let memoryCart: CartLine[] = [];
const EMPTY_CART: CartLine[] = [];
const listeners = new Set<() => void>();

function emitCart() {
  for (const listener of listeners) listener();
}

function subscribeCart(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getCartSnapshot() {
  return memoryCart;
}

function getServerCartSnapshot(): CartLine[] {
  return EMPTY_CART;
}

function writeCart(next: CartLine[]) {
  memoryCart = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* quota / private mode */
  }
  emitCart();
}

function ensureCartHydrated() {
  if (typeof window === "undefined") return;
  if ((ensureCartHydrated as { done?: boolean }).done) return;
  memoryCart = readStoredCart();
  (ensureCartHydrated as { done?: boolean }).done = true;
  emitCart();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(
    subscribeCart,
    () => {
      ensureCartHydrated();
      return getCartSnapshot();
    },
    getServerCartSnapshot,
  );
  const ready = useSyncExternalStore(
    subscribeCart,
    () => {
      ensureCartHydrated();
      return true;
    },
    () => false,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(
    () => setDrawerOpen((open) => !open),
    [],
  );

  const addItem = useCallback((slug: string, qty = 1) => {
    if (!getProduct(slug)) return;
    const nextQty = Math.max(1, Math.min(99, Math.floor(qty)));
    ensureCartHydrated();
    const prev = memoryCart;
    const existing = prev.find((line) => line.slug === slug);
    const next = existing
      ? prev.map((line) =>
          line.slug === slug
            ? { ...line, qty: Math.min(99, line.qty + nextQty) }
            : line,
        )
      : [...prev, { slug, qty: nextQty }];
    writeCart(next);
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    const nextQty = Math.floor(qty);
    ensureCartHydrated();
    const next =
      nextQty <= 0
        ? memoryCart.filter((line) => line.slug !== slug)
        : memoryCart.map((line) =>
            line.slug === slug
              ? { ...line, qty: Math.min(99, nextQty) }
              : line,
          );
    writeCart(next);
  }, []);

  const removeItem = useCallback((slug: string) => {
    ensureCartHydrated();
    writeCart(memoryCart.filter((line) => line.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const { itemCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of lines) {
      const product = getProduct(line.slug);
      if (!product) continue;
      count += line.qty;
      total += product.price * line.qty;
    }
    return { itemCount: count, subtotal: total };
  }, [lines]);

  const amountToFreeShipping = Math.max(
    0,
    commerce.freeShippingThreshold - subtotal,
  );

  const value = useMemo(
    () => ({
      lines,
      ready,
      drawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      setQty,
      removeItem,
      clearCart,
      itemCount,
      subtotal,
      amountToFreeShipping,
    }),
    [
      lines,
      ready,
      drawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      setQty,
      removeItem,
      clearCart,
      itemCount,
      subtotal,
      amountToFreeShipping,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
