import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";
import { GalleryGrid } from "@/components/GalleryGrid";
import { archGallery } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding Arch Rentals",
  description: `Wedding arch rentals with delivery, setup, and removal serving ${site.area}.`,
};

export default function ArchesPage() {
  return (
    <div className="pb-20">
      <section className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h1 className="animate-fade-up font-serif text-4xl text-foreground md:text-5xl">
          Wedding Arch Rentals
        </h1>
        <h2 className="animate-fade-up delay-1 mt-6 font-serif text-2xl text-muted md:text-3xl">
          Congrats!
        </h2>
        <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
          Congrats on your engagement! We are thrilled to be a small part of
          your big day. Rent a wedding arch with us and we will take care of the
          delivery, setup, and removal. Many venues require same-day service —
          which is why it can be hard to find a vendor who will help. We happily
          deliver, set up, and remove wedding arches the same day. Check out our
          styles below.
        </p>
        <div className="animate-fade-up delay-3 mt-8">
          <CtaLink href="/contact">Contact Us</CtaLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Our Wedding Arches.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Browse our styles below. We are constantly adding and testing new
            options, so let us know if you have a style in mind on our contact
            form.
          </p>
          <p className="mt-3 text-sm text-muted">
            Wedding arches are typically about 7&apos; tall, 5&apos; wide, and
            3&apos; deep. Photos are placeholders until our inventory gallery is
            ready.
          </p>
        </div>
        <div className="mt-12">
          <GalleryGrid items={archGallery} />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-serif text-2xl text-foreground">More Info:</h2>
        <p className="mt-4 text-muted leading-relaxed">
          {site.name} focuses on ceremony rentals for couples across{" "}
          {site.area}. From classic white arches to birch and dark wood arbors,
          we handle the logistics so you can focus on the moment.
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
