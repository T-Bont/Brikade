"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CtaLink } from "@/components/CtaLink";
import { navLinks, site } from "@/lib/site";

const mainNavLinks = navLinks.filter((link) => link.href !== "/contact");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md animate-fade-in">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8 md:py-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-serif text-lg leading-tight tracking-wide text-foreground transition-opacity hover:opacity-70 sm:text-xl md:text-2xl"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {mainNavLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  active
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <CtaLink href="/contact" size="sm">
            Contact Us
          </CtaLink>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-sm border border-border px-3 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100svh-4.25rem)] overflow-y-auto overscroll-contain border-t border-border bg-surface px-5 pb-8 pt-2 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-border/60 py-3.5 font-serif text-2xl text-foreground transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6">
              <CtaLink href="/contact" fullWidth>
                Contact Us
              </CtaLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
