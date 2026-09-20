import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr] md:px-8 md:py-14">
        <div>
          <p className="font-serif text-2xl text-foreground md:text-3xl">
            {site.name}
          </p>
          <p className="mt-3 max-w-md text-muted leading-relaxed">
            Based in {site.area}.
            <br />
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center break-all underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.email}
            </a>
            <br />
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.phone}
            </a>
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end md:justify-end">
          <p className="text-sm text-muted">
            Peak May–October weekends book quickly.
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-11 w-full items-center justify-center bg-accent px-5 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-accent-hover sm:w-auto"
          >
            Contact Us
          </Link>
        </div>
      </div>
      <div className="border-t border-border px-5 py-4 text-center text-xs text-muted md:px-8">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
