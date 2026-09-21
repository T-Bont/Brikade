import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CanopyProductGrid } from "@/components/CanopyProductGrid";
import { CtaLink } from "@/components/CtaLink";
import { canopyProducts } from "@/lib/canopies";
import { canopyHeroImage } from "@/lib/images";
import { site } from "@/lib/site";

const pagePath = "/wichita-ks/wedding-canopy-rentals";
const pageUrl = `https://magnoliaeventsks.com${pagePath}`;

export const metadata: Metadata = {
  title: "Wedding Canopy Rentals in Wichita, KS",
  description:
    "Wedding canopy rental in Wichita, KS with local delivery, setup, and removal for shaded outdoor ceremonies at Botanica, Eberly Farm, and other Wichita-area venues. Request a free quote.",
  alternates: {
    canonical: pagePath,
  },
};

const faqs = [
  {
    question:
      "How much space does a four-post canopy cover, and does it need a permit?",
    answer:
      "Our ceremony canopies are roughly 7' tall × 7' wide, shade for the couple and officiant (and a small wedding party). City and county forms generally require a permit for a no-sides canopy of about 401 sq ft or more, or a tent with sides of about 201 sq ft or more; small ceremony canopies generally fall below these permit thresholds, but we will confirm with your venues rules before setup.",
  },
  {
    question: "Does a canopy handle wind differently than an arch?",
    answer:
      "A four-post canopy with a fabric top presents more surface area to the wind than a slim open frame, so bracing and anchoring matter even more. Sedgwick County Fire's tent guidance expects structures to be adequately braced and anchored against weather. We do not promise storm-proofing or publish a Wichita wind rating. Tell us your date, fabric or drape plans, and venue so we can talk through if weather causes fabric to come down or if setup is called off.",
  },
  {
    question: "Will a canopy actually help with summer sun?",
    answer:
      "Wichita's hot season runs roughly early June through mid-September, with July's average high around 93°F, and the muggier stretch lasting from late May into late September. An overhead canopy shades the ceremony party under the frame, typically the couple and officiant, and maybe a small wedding party. Share your ceremony time and whether you want a fabric top when you request a quote so we can set expectations for coverage.",
  },
  {
    question:
      "Where can a canopy be set up, and how far ahead should I book?",
    answer:
      "We deliver, set up, and remove wedding canopies across Wichita and surrounding areas for gardens, farms, parks, and other outdoor ceremony spots, as long as the venue allows the structure. On City of Wichita park property, contact Special Events at 316-268-4665 about the Community Event process; it is unclear whether a small ceremony always needs an application and is best to verify with the city prior. Peak season runs May–October, with September/October Saturdays at popular venues booking far ahead and April/May weekends filling quickly. If weather threatens, nearby indoor options include Botanica's Terrace Room, Lotus Hall, and Pavilion, plus Eberly Farm's Lodge.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Service"],
  name: `${site.name} — Wedding Canopy Rentals in Wichita, KS`,
  description:
    "Wedding canopy rental in Wichita, KS with local delivery, professional setup, and same-day removal for shaded outdoor ceremony spaces.",
  url: pageUrl,
  telephone: site.phone,
  email: site.email,
  areaServed: {
    "@type": "City",
    name: "Wichita",
    containedInPlace: {
      "@type": "State",
      name: "Kansas",
    },
  },
  serviceType: "Wedding canopy rental",
  provider: {
    "@type": "LocalBusiness",
    name: site.name,
    telephone: site.phone,
    email: site.email,
    areaServed: "Wichita, KS and surrounding areas",
  },
};

export default function WichitaWeddingCanopyRentalsPage() {
  return (
    <div className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative min-h-[68svh] overflow-hidden md:min-h-[85vh]">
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
        <div className="relative mx-auto flex min-h-[60svh] max-w-6xl items-center justify-center px-5 md:min-h-[75vh] md:px-8">
          <h1 className="animate-fade-up text-center font-serif text-4xl text-white md:text-6xl">
            Wedding Canopy Rentals in Wichita, KS
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2 className="animate-fade-up delay-1 font-serif text-2xl text-muted md:text-3xl">
          Local wedding canopy delivery, setup &amp; removal for Wichita
          ceremonies
        </h2>
        <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
          Looking for a wedding canopy rental in Wichita, KS? {site.name}{" "}
          delivers, installs, and removes four-post ceremony canopies for outdoor
          ceremonies with overhead shade for the couple and officiant when Kansas
          summers run hot. Many Wichita venues require same-day vendor service;
          we plan for that window so the structure is ready when guests take
          their seats.
        </p>
        <p className="animate-fade-up delay-2 mt-4 text-muted leading-relaxed">
          Peak season here runs May through October. September and October
          Saturdays at popular venues often book far ahead, and April/May
          weekends fill quickly too. Reach out early with your date and venue so
          we can hold the style you want.
        </p>
        <div className="animate-fade-up delay-3 mt-8">
          <CtaLink href="/contact">Request a Quote</CtaLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Our Wedding Canopies
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Browse styles available for Wichita-area delivery and setup. Prefer
            something custom? Note it on the contact form.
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

      <section className="mx-auto mt-16 max-w-3xl px-5 md:mt-20 md:px-8">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Canopies at Wichita&apos;s ceremony spots
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Unlike an arch, a canopy needs enough clear and flat ground to support its larger footprint, and sometimes venue approval
          for the structure. Here is how common Wichita-area spaces
          relate to a canopy. Send us your exact spot and we
          will confirm before you book.
        </p>

        <div className="mt-10 space-y-8">
          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Botanica, The Wichita Gardens
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Botanica&apos;s outdoor wedding spaces range from intimate gardens
              to larger meadows and terraces, and the venue works with outside
              coordinators on décor and set-up. That makes it a practical place
              for a delivered ceremony canopy once placement and any fabric or
              floral plans are cleared with their team, especially for sunny
              afternoon vows under open sky.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Eberly Farm
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Eberly Farm has a covered outdoor stage, woodland grounds, and a
              climate-controlled Lodge. If your ceremony is already under that
              covered stage, a four-post canopy may be redundant. If you are on
              open lawn instead, shade and framing can still matter, and we can
              help you decide based on the exact spot.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Dyck Arboretum of the Plains (Hesston)
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              North of Wichita in Hesston, Dyck Arboretum offers lakeside
              ceremony locations and a more private amphitheater. The venue must
              approve decorations and structures, so ensure to inquire about using a canopy prior to booking, but we can help you in this process.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Sedgwick County Park &amp; city gazebos
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Sedgwick County Park has a wide selection of reservable shelters. City gazebos at Riverside
              Central, Douglas River Corridor, Kansas Firefighters Memorial
              Park, and Longview Neighborhood Park are first-come, first-serve
              and already provide overhead cover. While a rented canopy may be
              unnecessary if you plan to use a permanent gazebo it can still add a special aesthetic.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Summer shade &amp; indoor backups
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              When highs climb through the summer, couples often want overhead
              shade for the vows, or a solid indoor backup if storms move in.
              Nearby indoor options include Botanica&apos;s Terrace Room, Lotus
              Hall, and Pavilion; Eberly Farm&apos;s Lodge; Seasons Venue at OJ
              Watson Park (about 100 guests); and CityArts in Old Town Square.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Parks near Riverside &amp; the riverfront
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Open park lawns around Riverside and the Arkansas riverfront can
              work for a shaded canopy ceremony when the city allows the setup.
              If you are planning riverside photos near Keeper of the Plains in
              fall 2026, note that city construction (retaining wall, drainage,
              and trail work) runs roughly through November 2026 with some trail
              sections closed.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 md:px-8 md:mt-20">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Permits, footprint &amp; anchoring for ceremony canopies
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Whether a wedding canopy needs a formal permit in Wichita depends on
          footprint, sides or drapes, and whether you are on public park
          property. We confirm size and venue rules with you before setup to ensure a smooth process.
        </p>
        <ul className="mt-6 list-disc space-y-4 pl-5 text-muted leading-relaxed">
          <li>
            City/county building guidance generally calls for a permit when a
            canopy with no sides reaches about 401 sq ft or more, or a tent with
            sides reaches about 201 sq ft or more. Sedgwick County Fire looks at
            structures over 400 sq ft and expects them to be braced and anchored
            against weather.
          </li>
          <li>
            Our typical ceremony canopy footprint (~7&apos; × 7&apos;) sits well
            under those square-footage cutoffs, but sides, drapes, or a larger
            custom frame can change the picture so it is best to check with the venue.
          </li>
          <li>
            Ceremonies on City of Wichita park property may fall under the
            Community Event application. Contact Special Events at{" "}
            <a
              href="tel:+13162684665"
              className="text-accent underline-offset-2 hover:underline"
            >
              316-268-4665
            </a>{" "}
            to confirm, public-property arrangements are often expected about
            45 days ahead. We will not claim a small ceremony does or does not
            qualify, be sure to ask the city.
          </li>
          <li>
            Wichita parks are closed midnight to 6 a.m. unless posted otherwise.
            The park code of conduct prohibits blocking access and unreasonably
            limiting others&apos; use. This is relevant when a canopy sits near paths or
            shared lawns.
          </li>
        </ul>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 md:px-8 md:mt-20">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Wichita wedding canopy rental FAQ
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Straight answers for couples comparing wedding canopy rental options
          in Wichita, KS. Focused on footprint, shade, wind, and booking
          timing.
        </p>
        <div className="mt-8 space-y-6">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="border border-border bg-surface px-5 py-6"
            >
              <h3 className="font-serif text-xl text-foreground">
                {faq.question}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-serif text-2xl text-foreground">
          Ready for shaded vows in Wichita?
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          Tell us your date, venue, and preferred canopy style. We will confirm
          footprint, permits if needed, anchoring, and same-day setup timing.
        </p>
        <div className="mt-8">
          <CtaLink href="/contact">Request a Quote</CtaLink>
        </div>
        <p className="mt-10 text-sm text-muted">
          Looking for an arch instead?{" "}
          <Link
            href="/wichita-ks/wedding-arch-rentals"
            className="text-accent underline-offset-2 hover:underline"
          >
            Wedding arch rentals in Wichita, KS
          </Link>
        </p>
      </section>
    </div>
  );
}
