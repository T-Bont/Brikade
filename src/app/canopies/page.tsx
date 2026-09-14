import type { Metadata } from "next";
import Image from "next/image";
import { CanopyProductGrid } from "@/components/CanopyProductGrid";
import { CtaLink } from "@/components/CtaLink";
import { GalleryGrid } from "@/components/GalleryGrid";
import { canopyProducts } from "@/lib/canopies";
import { canopyHeroImage, recentWeddingGallery } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Canopy Rentals",
  description: `Canopy rentals with delivery, setup, and removal serving ${site.area}.`,
};

export default function CanopiesPage() {
  return (
    <div className="pb-20">
      <section className="relative min-h-[75vh] overflow-hidden md:min-h-[85vh]">
        <Image
          src={canopyHeroImage.src}
          alt={canopyHeroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: canopyHeroImage.objectPosition }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[65vh] max-w-6xl items-center justify-center px-5 md:min-h-[75vh] md:px-8">
          <h1 className="animate-fade-up text-center font-serif text-4xl text-white md:text-6xl">
            Canopy Rentals
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2 className="animate-fade-up delay-1 font-serif text-2xl text-muted md:text-3xl">
          Congrats!
        </h2>
        <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
          Congrats on your engagement! We are thrilled to be a small part of
          your big day. Rent a canopy with us and we will take care of the
          delivery, setup, and removal. Many venues require same-day service —
          which is why it can be hard to find a vendor who will help. We happily
          deliver, set up, and remove canopies the same day. Browse our styles
          below.
        </p>
        <div className="animate-fade-up delay-3 mt-8">
          <CtaLink href="/contact">Contact Us</CtaLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Our Canopies.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Browse our styles below. We are always open to new ideas — tell us
            if you have a style in mind on the contact form.
          </p>
          <p className="mt-3 text-sm text-muted">
            Canopies are roughly 7&apos; tall × 7&apos; wide but can vary by
            style.
          </p>
        </div>
        <div className="mt-12">
          <CanopyProductGrid products={canopyProducts} />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5 md:px-8">
        <h2 className="text-center font-serif text-3xl text-foreground">
          Photos from Recent Weddings.
        </h2>
        <div className="mt-10">
          <GalleryGrid items={recentWeddingGallery} columns={2} />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-serif text-2xl text-foreground">More Info:</h2>
        <p className="mt-4 text-muted leading-relaxed">
          {site.name} is a local rental business serving couples across{" "}
          {site.area}. We are a practical solution for canopy rentals at wedding
          venues, backyards, parks, and other ceremony spaces — with careful
          planning so your day stays on schedule.
        </p>
        <p className="mt-4 text-muted leading-relaxed">
          Get in touch today — most May–October weekend dates book up quickly.
        </p>
        <div className="mt-8">
          <CtaLink href="/contact">Contact Us</CtaLink>
        </div>
      </section>
    </div>
  );
}
