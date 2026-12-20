import Image from "next/image";
import Link from "next/link";
import { commerce, site } from "@/lib/site";

const guarantees = [
  "Free missing-piece replacements for life",
  `${commerce.returnWindowDays}-day returns on unbuilt kits`,
  `Free shipping over $${commerce.freeShippingThreshold}`,
  "Talk directly to the founder",
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="hazard-rule" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.3fr_1fr_1fr] md:px-8 md:py-14">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/brand/brikade-logo.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <span className="font-display text-2xl font-bold tracking-[0.08em] uppercase">
              <span className="text-accent">Brik</span>ade
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-muted leading-relaxed">
            {site.tagline}
          </p>
          <p className="mt-4 text-sm text-muted">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center break-all underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.email}
            </a>
          </p>
        </div>

        <div>
          <p className="section-label">{"// Guarantees"}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted leading-relaxed">
            {guarantees.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ▸
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="section-label">{"// Navigate"}</p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <Link
                href="/products/sturmtiger"
                className="inline-flex min-h-11 items-center text-foreground transition-colors hover:text-accent"
              >
                Sturmtiger
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center text-foreground transition-colors hover:text-accent"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/policies"
                className="inline-flex min-h-11 items-center text-foreground transition-colors hover:text-accent"
              >
                Policies
              </Link>
            </li>
            <li>
              <Link
                href="/contact?topic=parts"
                className="inline-flex min-h-11 items-center text-foreground transition-colors hover:text-accent"
              >
                Request a part
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-5 py-4 text-center text-xs text-muted md:px-8">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
