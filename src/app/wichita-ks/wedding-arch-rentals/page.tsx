import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArchProductGrid } from "@/components/ArchProductGrid";
import { CtaLink } from "@/components/CtaLink";
import { archProducts } from "@/lib/arches";
import { archHeroImage } from "@/lib/images";
import { site } from "@/lib/site";

const pagePath = "/wichita-ks/wedding-arch-rentals";
const pageUrl = `https://magnoliaeventsks.com${pagePath}`;

export const metadata: Metadata = {
  title: "Wedding Arch Rentals in Wichita, KS",
  description:
    "Wedding arch rental in Wichita, KS with local delivery, setup, and removal for ceremonies at Botanica, Eberly Farm, and other Wichita-area venues. Request a free quote.",
  alternates: {
    canonical: pagePath,
  },
};

const faqs = [
  {
    question: "Is a tall freestanding arch safe in Wichita's wind?",
    answer:
      "Wichita's average hourly wind typically runs about 10–13 mph and peaks in spring (April averages around 12.6 mph at the airport, wide-area hourly averages). Strong fronts do happen; NWS Wichita reported gusts of 55–65 mph across most of the area during a March 15, 2026 wind event. We brace and anchor every arch for the ground and forecast that day, and we will not leave a structure standing if conditions are unsafe. Send us your ceremony date and venue so we can talk through wind and setup for your spot. We do not quote a guaranteed wind rating.",
  },
  {
    question: "Will an arch fit the ceremony spot at my venue?",
    answer:
      "It depends on the space. Botanica's outdoor areas range from the Shakespeare Garden (about 15 guests) and Beverly Blue (70) up to the Main Meadow and Martha Parriott Terrace (300 each), and the venue works with outside coordinators on décor and set-up. Dyck Arboretum of the Plains in Hesston must approve decorations and structures. Eberly Farm's covered outdoor stage may or may not suit a tall freestanding arch. City gazebos are permanent and first-come, first-serve, so a rented arch may be unnecessary there. Send us your venue and ceremony spot, and we will confirm fit and venue rules before you book.",
  },
  {
    question: "How is an arch anchored on grass versus a hard surface?",
    answer:
      "Tell us whether your ceremony is on grass, patio, or pavement. Soft ground and hardscape need different anchoring, and many venues restrict stakes. If stakes are allowed, we treat Kansas 811 as the safe default: call at least two full working days before driving anything into the ground (marks are valid 20 calendar days). Share your surface type when you request a quote and we will confirm the method with your venue before setup.",
  },
  {
    question: "Do you deliver in the Wichita area, and what if it storms?",
    answer:
      "Yes! We deliver, set up, and remove wedding arches for ceremonies across Wichita and surrounding areas. Kansas peak wedding season runs May–October; September and October Saturdays at top venues can book years ahead, and April/May weekends fill quickly too. Many venues require same-day service. If weather threatens an outdoor plan, indoor backups nearby include Botanica's Terrace Room, Lotus Hall, and Pavilion, plus Eberly Farm's climate-controlled Lodge. Tell us your date, venue, and backup plan when you reach out so we can schedule delivery and setup around your timeline.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Service"],
  name: `${site.name} — Wedding Arch Rentals in Wichita, KS`,
  description:
    "Wedding arch rental in Wichita, KS with local delivery, professional setup, and same-day removal for outdoor and indoor ceremony spaces.",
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
  serviceType: "Wedding arch rental",
  provider: {
    "@type": "LocalBusiness",
    name: site.name,
    telephone: site.phone,
    email: site.email,
    areaServed: "Wichita, KS and surrounding areas",
  },
};

export default function WichitaWeddingArchRentalsPage() {
  return (
    <div className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative min-h-[68svh] overflow-hidden md:min-h-[85vh]">
        <Image
          src={archHeroImage.src}
          alt={archHeroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: archHeroImage.objectPosition }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[60svh] max-w-6xl items-center justify-center px-5 md:min-h-[75vh] md:px-8">
          <h1 className="animate-fade-up text-center font-serif text-4xl text-white md:text-6xl">
            Wedding Arch Rentals in Wichita, KS
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2 className="animate-fade-up delay-1 font-serif text-2xl text-muted md:text-3xl">
          Local wedding arch delivery, setup &amp; removal for Wichita ceremonies
        </h2>
        <p className="animate-fade-up delay-2 mt-5 text-muted leading-relaxed">
          Looking for a wedding arch rental in Wichita, KS? {site.name} delivers,
          installs, and removes freestanding ceremony arches at gardens, farms,
          parks, and indoor backup spaces across the metro. Many Wichita venues
          require same-day vendor service, andwe plan for that window so your
          aisle is ready when guests arrive.
        </p>
        <p className="animate-fade-up delay-2 mt-4 text-muted leading-relaxed">
          Peak season here runs May through October. September and October
          Saturdays at popular venues often book far ahead, and April/May
          weekends fill quickly too. Reach out early with your date and venue
          so we can hold the style you want.
        </p>
        <div className="animate-fade-up delay-3 mt-8">
          <CtaLink href="/contact">Request a Quote</CtaLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Our Wedding Arches
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Browse styles available for Wichita-area delivery and setup. Prefer
            something custom? Note it on the contact form.
          </p>
          <p className="mt-3 text-sm text-muted">
            Wedding arches are typically about 7&apos; tall × 5–7&apos; wide but
            can vary by style.
          </p>
        </div>
        <div className="mt-12">
          <ArchProductGrid products={archProducts} />
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 md:mt-20 md:px-8">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Arches at Wichita&apos;s ceremony spots
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          An arch has to fit the aisle, abide by venue rules (which you might not have thought of!), and still look right
          in photos. Here is how common Wichita-area ceremony spaces relate to a
          freestanding rental arch. Feel free tosend us your exact spot and we will confirm
          before you book.
        </p>

        <div className="mt-10 space-y-8">
          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Botanica, The Wichita Gardens
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Botanica&apos;s outdoor wedding spaces span a wide range of guest
              counts: Main Meadow and Martha Parriott Terrace (about 300 each),
              Chinese Garden of Friendship (200), Beverly Blue (70), and
              Shakespeare (15). The venue works with outside coordinators on
              décor and set-up needs, which makes it a practical place for a
              delivered ceremony arch, once you confirm placement with their
              team.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Eberly Farm
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Eberly Farm offers a covered outdoor stage, a wraparound porch,
              woodland grounds, and a climate-controlled Lodge. A tall
              freestanding arch may or may not suit an already-covered stage, but that is something we can help verify before you book.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Dyck Arboretum of the Plains (Hesston)
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              North of Wichita in Hesston, Dyck Arboretum offers lakeside
              ceremony locations and a more private amphitheater. The venue must
              approve decorations and structures, so be sure to get approval prior to booking, which we can assist with.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Sedgwick County Park &amp; city gazebos
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Sedgwick County Park lists reservable shelters (including
              Wheatland by the fishing dock). The City of Wichita lists first-come,
              first-serve gazebos at Riverside Central, Douglas River Corridor,
              Kansas Firefighters Memorial Park, and Longview Neighborhood Park.
              While a gazebo already frames your vows, an arch can provide an even better aesthetic.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Indoor backups when the forecast turns
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Spring wind and rain are common here, so many couples keep an
              indoor option. Nearby backups include Botanica&apos;s Terrace Room
              (300), Lotus Hall (200), and Pavilion (70); Eberly Farm&apos;s
              Lodge; Seasons Venue at OJ Watson Park (about 100 guests); and
              CityArts in Old Town Square.
            </p>
          </article>

          <article>
            <h3 className="font-serif text-xl text-foreground md:text-2xl">
              Riverside &amp; Keeper of the Plains
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              Botanica sits in the Riverside neighborhood, minutes from Keeper
              of the Plains, Old Town, and Delano — useful for photo timing
              around your ceremony. Note: city construction near Keeper of the
              Plains (retaining wall, drainage, and trail work) runs roughly
              July through November 2026, with riverside trail sections closed.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 md:px-8 md:mt-20">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Permits, parks &amp; anchoring for ceremony arches
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          There is no city or county page that clearly states a small private
          ceremony with an arch needs its own permit. Rules depend on where you
          marry and how the structure is placed. We can help you confirm with your venue before you book.
        </p>
        <ul className="mt-6 list-disc space-y-4 pl-5 text-muted leading-relaxed">
          <li>
            Ceremonies on City of Wichita park property may fall under the
            Community Event application. Contact Special Events at{" "}
            <a
              href="tel:+13162684665"
              className="text-accent underline-offset-2 hover:underline"
            >
              316-268-4665
            </a>{" "}
            to confirm whether your plan needs one, public-property
            arrangements are often expected about 45 days ahead. We will not
            claim a 40-person ceremony does or does not qualify, be sure to ask the city.
          </li>
          <li>
            Wichita parks are closed midnight to 6 a.m. unless posted otherwise.
            The park code of conduct also prohibits blocking access to
            facilities and unreasonably limiting others&apos; use.
          </li>
          <li>
            If stakes are part of the plan, call Kansas 811 at least two full
            working days beforehand. It is unclear whether shallow ceremony
            stakes count as digging, so we treat the call as standard practice.
          </li>
          <li>
            Anchoring differs on grass versus patio or pavement, and venues
            often restrict stakes. Ask us about anchoring for your ground type
            when you request a quote, we do not publish a Wichita-specific
            wind-load rating for arches.
          </li>
        </ul>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 md:px-8 md:mt-20">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Wichita wedding arch rental FAQ
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Straight answers for couples comparing wedding arch rental options in
          Wichita, KS. Based on local venue and weather context.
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
          Ready to frame your vows in Wichita?
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          Tell us your date, venue, and preferred arch style. We will confirm
          fit, anchoring, and same-day setup timing.
        </p>
        <div className="mt-8">
          <CtaLink href="/contact">Request a Quote</CtaLink>
        </div>
        <p className="mt-10 text-sm text-muted">
          Looking for a canopy instead?{" "}
          <Link
            href="/wichita-ks/wedding-canopy-rentals"
            className="text-accent underline-offset-2 hover:underline"
          >
            Wedding canopy rentals in Wichita, KS
          </Link>
        </p>
      </section>
    </div>
  );
}
