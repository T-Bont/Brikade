import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";

export const metadata: Metadata = {
  title: "Start Here: Wedding Arch & Canopy Rentals in Wichita",
  description:
    "Learn about our rental process and what to think about before you book a wedding arch or canopy in Wichita, KS.",
  alternates: {
    canonical: "/start-here",
  },
};

export default function StartHerePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="animate-fade-up font-serif text-4xl text-foreground md:text-5xl">
        Start here. Learn about our rental process.
      </h1>
      <p className="animate-fade-up delay-1 mt-6 font-serif text-2xl text-muted md:text-3xl">
        Some things to think about before you book…
      </p>
      <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
        We are a small, family-run business whose goal is to provide simple,
        affordable wedding arch and canopy rentals in Wichita and the surrounding
        areas. We realize not everyone has experience planning events, so here is
        some helpful information to get you started:
      </p>

      <div className="mt-14 space-y-12">
        <section className="animate-fade-up delay-2">
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Rain Contingency Plan
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            As good as it is to have hope, it is unfortunately not a plan. Think through 
            a rain contingency. If the ceremony might move indoors, that changes where and 
            how we set up your arch or canopy, please tell us in advance what your backup plan
            may look like.
          </p>
        </section>

        <hr className="border-border" />

        <section>
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Timing Requirements
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Does your venue require same-day setup and removal? Let us know
            early so we can plan delivery and pickup around those rules. Many
            venues have tight windows, and we want to make sure your arch or
            canopy is ready when you need it, and cleared on time.
          </p>
        </section>

        <hr className="border-border" />

        <section>
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Ceremony and Reception in the Same Space?
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            If the ceremony and reception share the same room, that space has
            to be turned over between the two. We need to know exactly when
            that will happen so we can schedule setup and removal around the
            flip. Share those times with us as soon as you have them.
          </p>
        </section>

        <hr className="border-border" />

        <section>
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Scout your location and take pictures.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Photos of the exact setup spot, and a note about which direction
            the arch or canopy should face, will let us get to work as soon as we
            arrive. A simple map or phone photo is better than waiting for
            someone from the wedding party to meet us with last-minute
            instructions.
          </p>
        </section>

        <hr className="border-border" />

        <section>
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Floral Arrangements
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Our rental services do not include floral or fabric décor (yet!). Flowers
            and draping are a great way to make your arch or canopy feel
            uniquely yours. If you are decorating yourself, bring zip ties,
            twine, or whatever your florist recommends.
          </p>
        </section>
      </div>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <CtaLink href="/contact">Contact Us</CtaLink>
        <CtaLink href="/services" variant="ghost">
          Rental Services
        </CtaLink>
      </div>
    </div>
  );
}
