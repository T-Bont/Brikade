import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for orders, missing pieces, or reviews.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 md:px-8 md:py-20">
      <p className="section-label animate-fade-up">{"// Contact"}</p>
      <h1 className="animate-fade-up mt-3 font-display text-4xl font-bold uppercase tracking-wide text-foreground md:text-5xl">
        Talk to Brikade
      </h1>
      <p className="animate-fade-up delay-1 mt-4 text-muted leading-relaxed">
        Order questions, missing pieces, and reviews all come through here.
        Prefer email?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-10">
        <Suspense
          fallback={
            <p className="text-sm text-muted">Loading contact form…</p>
          }
        >
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}
