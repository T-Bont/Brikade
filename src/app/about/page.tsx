import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Family-Run Wedding Rentals in Wichita",
  description: `Meet ${site.name}, a small family-run wedding ceremony rental business serving ${site.area}.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="animate-fade-up font-serif text-4xl text-foreground md:text-5xl">
        About {site.name}
      </h1>
      <p className="animate-fade-up delay-1 mt-6 text-muted leading-relaxed md:text-lg">
        We are a small, family-run wedding ceremony rental business based in
        Wichita, Kansas. We started {site.name} because couples kept asking for
        a simple, affordable way to frame their vows without the stress of
        hauling, assembling, or guessing whether a structure would fit their
        venue.
      </p>
      <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
        Today we offer wedding arches and ceremony canopies with professional
        delivery, setup, and removal across {site.area}. We intentionally keep
        our weekend calendar limited so every ceremony gets careful planning
        and our full attention.
      </p>

      <section className="mt-14">
        <h2 className="font-serif text-2xl text-foreground md:text-3xl">
          Why we stay small on purpose
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          Wedding weekends fill up fast in Kansas, and oversized rental
          companies often stack jobs so tightly that something has to give. We
          would rather take fewer bookings and show up prepared, on time, and
          calm. When you schedule with us, you speak with the people who will
          set up your ceremony, so your questions get real answers.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foreground md:text-3xl">
          Where we serve
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          We deliver throughout the Wichita metro and nearby communities,
          including {site.serviceAreas.slice(0, -1).join(", ")}, and{" "}
          {site.serviceAreas[site.serviceAreas.length - 1]}. Whether your
          ceremony is at a garden venue, farm, backyard, or park, tell us your
          date and location and we will confirm fit, timing, and anchoring.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-foreground md:text-3xl">
          Find us online
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          Prefer to start with Google?{" "}
          <a
            href={site.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            Find us on Google
          </a>
          , then reach out when you are ready for a quote.
        </p>
      </section>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <CtaLink href="/contact">Contact Us</CtaLink>
        <CtaLink href="/start-here" variant="ghost">
          Start Here
        </CtaLink>
      </div>
    </div>
  );
}
