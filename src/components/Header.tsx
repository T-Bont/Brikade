"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const { itemCount, ready, toggleDrawer } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 transition-opacity hover:opacity-80"
          onClick={() => setMenuPath(null)}
        >
          <Image
            src="/brand/brikade-logo.jpg"
            alt={`${site.name} logo`}
            width={44}
            height={44}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="font-display text-xl font-bold tracking-[0.08em] uppercase text-foreground sm:text-2xl">
            <span className="text-accent">Brik</span>ade
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDrawer}
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center border border-border px-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            aria-label="Open cart"
          >
            Cart
            {ready && itemCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center bg-accent px-1 text-[0.65rem] font-bold text-background">
                {itemCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border px-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() =>
              setMenuPath((current) =>
                current === pathname ? null : pathname,
              )
            }
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100svh-4.25rem)] overflow-y-auto overscroll-contain border-t border-border bg-surface px-5 pb-8 pt-2 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuPath(null)}
                className="border-b border-border/60 py-3.5 font-display text-2xl font-semibold uppercase tracking-wide text-foreground transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
