import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Wedding Arch & Canopy Rentals in Wichita",
  description: `Request a quote from ${site.name} for wedding arch and canopy rentals in ${site.area}.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="animate-fade-up font-serif text-4xl text-foreground md:text-5xl">
        Contact Us
      </h1>
      <p className="animate-fade-up delay-1 mt-4 text-muted">
        Prefer email or a call?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
        >
          {site.email}
        </a>
        {" · "}
        <a
          href={site.phoneHref}
          className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
        >
          {site.phone}
        </a>
      </p>
      <p className="animate-fade-up delay-1 mt-3 text-sm text-muted">
        Or{" "}
        <a
          href={site.gbpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
        >
          find us on Google
        </a>
        .
      </p>
      <div className="mt-10">
        <ContactForm />
      </div>
    </div>
  );
}
