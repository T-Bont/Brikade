import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "Learn about our rental process and what to think about before you book a wedding arch or canopy.",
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
        We have been helping couples plan ceremony setups across the Wichita
        area, and a few early decisions make wedding day much smoother for
        everyone.
      </p>

      <div className="mt-14 space-y-12">
        <section className="animate-fade-up delay-2">
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Rain Contingency Plan
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Hope is not a plan. Think through a rain contingency. If the
            ceremony might move indoors, that changes where and how we set up
            your arch or canopy — please tell us in advance what your backup
            looks like.
          </p>
        </section>

        <hr className="border-border" />

        <section>
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Scout your location and take pictures.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Photos of the exact setup spot — and a note about which direction
            the arch or canopy should face — let us get to work as soon as we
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
            Our rental services do not include floral or fabric décor. Flowers
            and draping are a great way to make your arch or canopy feel
            uniquely yours. If you are decorating yourself, bring zip ties,
            twine, or whatever your florist recommends.
          </p>
        </section>
      </div>

      <div className="mt-14 flex flex-wrap gap-4">
        <CtaLink href="/contact">Contact Us</CtaLink>
        <CtaLink href="/services" variant="ghost">
          Rental Services
        </CtaLink>
      </div>
    </div>
  );
}
