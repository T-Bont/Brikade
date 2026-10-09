import type { Metadata } from "next";
import Image from "next/image";
import { CtaLink } from "@/components/CtaLink";
import { servicesHeroImage } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding Arch & Canopy Delivery and Setup in Wichita",
  description: `Professional wedding arch and canopy delivery, setup, and removal serving ${site.area}.`,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="relative min-h-[42svh] overflow-hidden md:min-h-[42vh]">
        <Image
          src={servicesHeroImage.src}
          alt={servicesHeroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: servicesHeroImage.objectPosition }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[42svh] max-w-4xl flex-col justify-end px-5 pb-12 pt-24 md:min-h-[42vh] md:px-8">
          <p className="animate-fade-up text-sm tracking-wide text-white/80">
            Professionally installed wedding arch and canopy rentals.
          </p>
          <h1 className="animate-fade-up delay-1 mt-3 font-serif text-2xl text-white sm:text-3xl md:text-5xl">
            Rent a wedding arch or canopy for your big day. Local delivery with
            professional installation and removal at your venue.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Why choose us?
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          We take your wedding day seriously. As a small business, our
          reputation depends on showing up prepared, on time, and calm, so we never
          add stress to your ceremony. We only accept a limited number of
          jobs per weekend so every setup gets the planning and time it
          deserves.
        </p>

        <hr className="my-12 border-border" />

        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Professional setup and removal services.
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          We are happy to set up your arch or canopy at your venue. Setup
          windows are often time-sensitive, so please confirm vendor arrival and
          removal rules with your venue.
        </p>

        <div className="mt-8 space-y-6">
          <article className="border border-border bg-surface px-5 py-6">
            <h3 className="font-serif text-xl text-foreground">Option 1</h3>
            <p className="mt-2 text-muted leading-relaxed">
              We set up a few hours before your ceremony and remove the
              structure the following morning.{" "}
              <span className="text-foreground">(Preferred when venues allow.)</span>
            </p>
          </article>
          <article className="border border-border bg-surface px-5 py-6">
            <h3 className="font-serif text-xl text-foreground">Option 2</h3>
            <p className="mt-2 text-muted leading-relaxed">
              Same-day setup and same-day removal immediately after the
              ceremony. This requires additional on-site time. We set up, wait
              through the ceremony window, then take everything down.
            </p>
          </article>
        </div>

        <hr className="my-12 border-border" />

        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Venues, backyards &amp; outdoor ceremonies
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Whether your ceremony is at a wedding venue, backyard, park, or other
          outdoor location around {site.area}, we deliver and install the arch or
          canopy that frames your vows. Tell us about your location and timeline
          when you request a quote.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <CtaLink href="/contact">Request a Quote</CtaLink>
          <CtaLink href="/start-here" variant="ghost">
            Start Here
          </CtaLink>
        </div>
      </section>
    </div>
  );
}
