import Image from "next/image";
import Link from "next/link";
import { CtaLink } from "@/components/CtaLink";
import { Testimonials } from "@/components/Testimonials";
import { categoryImages, heroImage } from "@/lib/images";
import { site } from "@/lib/site";

/** Shared crop box for homepage category cards; keep both the same. */
const categoryImageAspect = "aspect-[4/5]";

const rentalCategories = [
  {
    href: "/canopies",
    title: "Canopies",
    text: "Beautiful canopy rentals for weddings. Birch, dark cedar, copper, and more options.",
    image: categoryImages.canopies,
    // "horizontal% vertical%" - vertical only works if imageZoom > 1 (see below).
    imagePosition: "75% 10%",
    // Zoom in slightly so up/down panning works. Try 1.05-1.2. Must stay above 1.
    imageZoom: 1,
  },
  {
    href: "/arches",
    title: "Arches",
    text: "Rent a wedding arch. Many styles to choose from. Convenient delivery, setup & removal.",
    image: categoryImages.arches,
    imagePosition: "72% center",
  },
] as const;

const howItWorks = [
  {
    title: "1. Choose a style",
    text: "Browse our wedding arches and canopies, note the look you love, and tell us if you have something custom in mind.",
  },
  {
    title: "2. Confirm your date & venue",
    text: "Share your ceremony date, location, and any same-day setup rules. We check fit, timing, and anchoring before you book.",
  },
  {
    title: "3. We deliver, set up & remove",
    text: "On your wedding day we bring the structure, install it where it belongs, and take it down when you are done celebrating.",
  },
] as const;

const whatsIncluded = [
  {
    title: "Delivery to your ceremony spot",
    text: "We bring the arch or canopy to your venue, backyard, or park so you never have to haul or store anything.",
  },
  {
    title: "Professional setup",
    text: "We place and brace the structure for your ground type (grass, patio, or pavement) and confirm venue rules first.",
  },
  {
    title: "Same-day or next-morning removal",
    text: "Many Wichita-area venues require same-day vendor service. We plan for that window so your aisle is ready, then clear.",
  },
  {
    title: "Florist-friendly structures",
    text: "Our rentals are easy to dress with florals or draping. Flowers are not included, but we coordinate timing with your florist.",
  },
] as const;

const faqs = [
  {
    question: "How much do wedding arch and canopy rentals cost?",
    answer:
      "Arch rentals start at $100 and canopy rentals start at $200, depending on the style. Pricing on each product page is transparent so you can compare options before you request a quote.",
  },
  {
    question: "How far ahead should we book?",
    answer:
      "Peak wedding season in Kansas runs May through October. September and October Saturdays at popular venues often book far ahead, and April/May weekends fill quickly too. Reach out as soon as you have a date.",
  },
  {
    question: "What if the weather looks bad?",
    answer:
      "Outdoor ceremonies in Wichita need a rain contingency. Tell us your indoor backup plan early so we can adjust placement and timing. We will not leave a structure standing if conditions are unsafe.",
  },
  {
    question: "Do you provide flowers or draping?",
    answer:
      "Not yet. Many couples work with their own florist or DIY décor. Bring zip ties, twine, or whatever your florist recommends, and we will have the structure ready when they arrive.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[78svh] w-full overflow-hidden md:min-h-[78vh]">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: heroImage.objectPosition }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-5 pb-12 pt-24 md:min-h-[78vh] md:px-8 md:pb-20 md:pt-28">
          <p className="animate-fade-up font-serif text-[2.25rem] leading-tight text-white md:text-6xl lg:text-7xl">
            {site.name}
          </p>
          <h1 className="animate-fade-up delay-1 mt-3 max-w-2xl font-serif text-xl text-white/95 sm:text-2xl md:mt-4 md:text-3xl">
            Wedding Arch &amp; Canopy Rentals in Wichita, KS
          </h1>
          <p className="animate-fade-up delay-2 mt-3 max-w-xl text-sm text-white/85 sm:text-base md:mt-4 md:text-lg">
            Wedding ceremony rentals serving {site.area}. Delivery, setup, and
            removal handled for you.
          </p>
          <div className="animate-fade-up delay-3 mt-7 md:mt-8">
            <CtaLink href="/contact">Contact Us</CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {site.name}
        </h2>
        <p className="mt-5 text-muted leading-relaxed md:text-lg">
          Thank you for visiting and congratulations! We are a specialty wedding
          ceremony rental business serving {site.area}. We currently offer
          wedding arches and canopies with professional delivery, setup, and
          removal, so you can focus on the vows, not the logistics.
        </p>
        <p className="mt-6 font-serif text-xl text-foreground">
          Our Current Rentals
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="grid gap-8 sm:grid-cols-2">
          {rentalCategories.map((item) => (
            <Link
              key={item.href + item.title}
              href={item.href}
              className="group block"
            >
              <div
                className={`relative ${categoryImageAspect} overflow-hidden bg-border`}
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700"
                  style={{
                    objectPosition: item.imagePosition,
                    ...("imageZoom" in item && item.imageZoom > 1
                      ? { transform: `scale(${item.imageZoom})` }
                      : {}),
                  }}
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {item.text}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="text-center font-serif text-3xl text-foreground md:text-4xl">
            Our Services
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Wedding Arch Rentals",
                text: "Rent a wedding arch for your ceremony. We can coordinate with your florist so the structure becomes a beautiful focal point and a lasting photo backdrop.",
                href: "/arches",
                linkLabel: "Browse arches",
              },
              {
                title: "Wedding Canopy Rentals",
                text: "Four-post ceremony canopies for indoor or outdoor weddings. Delivery, setup, and removal handled for you so you can focus on the moment.",
                href: "/canopies",
                linkLabel: "Browse canopies",
              },
              {
                title: "Delivery, Setup & Removal",
                text: "Getting married at a venue, backyard, or park? We offer professional delivery and installation with convenient removal options.",
                href: "/services",
                linkLabel: "Learn about services",
              },
            ].map((service) => (
              <article key={service.title}>
                <h3 className="font-serif text-xl text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {service.text}
                </p>
                <Link
                  href={service.href}
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {service.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="text-center font-serif text-3xl text-foreground md:text-4xl">
          How it works
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-muted leading-relaxed">
          Booking a wedding arch or canopy rental with us is straightforward:
          three clear steps from style choice to ceremony day.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {howItWorks.map((step) => (
            <article key={step.title}>
              <h3 className="font-serif text-xl text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed sm:text-base">
                {step.text}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CtaLink href="/start-here">Start Here</CtaLink>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="text-center font-serif text-3xl text-foreground md:text-4xl">
            Areas we serve
          </h2>
          <p className="mt-5 text-center text-muted leading-relaxed">
            We deliver wedding ceremony rentals throughout the Wichita metro and
            nearby communities. Looking for local details on arches or canopies
            in Wichita? Use the links next to Wichita below.
          </p>
          <ul className="mt-10 columns-1 gap-x-10 sm:columns-2">
            {site.serviceAreas.map((area) => (
              <li
                key={area}
                className="mb-3 break-inside-avoid text-foreground leading-relaxed"
              >
                {area === "Wichita" ? (
                  <>
                    Wichita{" "}
                    <span className="text-muted">
                      (
                      <Link
                        href="/wichita-ks/wedding-arch-rentals"
                        className="inline-flex min-h-11 items-center text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        arch rentals
                      </Link>
                      {" · "}
                      <Link
                        href="/wichita-ks/wedding-canopy-rentals"
                        className="inline-flex min-h-11 items-center text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        canopy rentals
                      </Link>
                      )
                    </span>
                  </>
                ) : (
                  area
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-muted">
            Ceremony outside this list?{" "}
            <Link
              href="/contact"
              className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            >
              Ask us
            </Link>
            . We may still be able to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="text-center font-serif text-3xl text-foreground md:text-4xl">
          What&apos;s included
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-muted leading-relaxed">
          Every rental includes the practical pieces couples need for a smooth
          ceremony, not just a structure dropped at the curb.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {whatsIncluded.map((item) => (
            <article key={item.title}>
              <h3 className="font-serif text-xl text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed sm:text-base">
                {item.text}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CtaLink href="/services">Rental Services</CtaLink>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          Your home for beautiful, professional wedding ceremony rentals.
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          We help couples create a clear focal point for the ceremony. Right now
          we offer wedding arches and canopies with professional delivery and
          setup. We are based in Wichita and serve the surrounding areas. As we grow,
          we plan to add more ceremony rental options to our inventory.
        </p>

        <h3 className="mt-12 font-serif text-2xl text-foreground">
          Wedding canopy rentals
        </h3>
        <p className="mt-3 text-muted leading-relaxed">
          A ceremony canopy is a four-post structure that frames your vows and
          creates a beautiful backdrop for photos. As more couples celebrate
          outdoors or outside traditional venues, canopies have become a popular
          choice for many kinds of ceremonies. A simple white birch canopy is a
          frequent favorite.
        </p>

        <h3 className="mt-10 font-serif text-2xl text-foreground">
          Wedding arch rentals
        </h3>
        <p className="mt-3 text-muted leading-relaxed">
          Whether you call it an arch, arbor, or trellis, it is one of the
          easiest ways to frame your vows. These structures are typically around
          7 feet tall and a few feet wide, and work for indoor or outdoor
          ceremonies. Browse traditional white, dark wood, birch, and more,
          or tell us if you have something different in mind. We are open to new styles!
        </p>

        <div className="mt-10">
          <CtaLink href="/start-here">Start Here</CtaLink>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Wedding rental FAQ
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Straight answers for couples planning a ceremony in Wichita and the
            surrounding areas.
          </p>
          <div className="mt-10 space-y-6">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="border border-border bg-background px-5 py-6"
              >
                <h3 className="font-serif text-xl text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-3 text-muted leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <CtaLink href="/contact">Request a Quote</CtaLink>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              Why choose us?
            </h2>
            <p className="mt-5 text-muted leading-relaxed md:text-lg">
              We&apos;re not the biggest rental company in the area, and we&apos;re
              not trying to be. We&apos;re small on purpose, as every product we
              deliver gets our full attention.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "A small business that shows up",
                text: "We only take on a limited number of weddings each weekend, so yours never gets squeezed between two others or double booked. When you schedule with us, you'll be speaking directly with the people setting up your ceremony so you can ask any questions you want.",
              },
              {
                title: "We don't disappear on you",
                text: "Wedding vendors ghosting couples a week before the big day is common enough that you've probably heard the horror story, or might even know someone who's lived it. We won't be the reason you're scrambling. If we've confirmed your date, we're showing up, end of story.",
              },
              {
                title: "Transparent Pricing",
                text: "We'd rather you know what your product actually costs, rather than having to sit through a sales call to find out.",
              },
            ].map((reason) => (
              <article
                key={reason.title}
                className="border border-border bg-surface px-5 py-6"
              >
                <h3 className="font-serif text-xl text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {reason.text}
                </p>
                {reason.title === "Transparent Pricing" ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    Don&apos;t believe us? Check out one of our{" "}
                    <Link
                      href="/arches"
                      className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      arches
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/canopies"
                      className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      canopies
                    </Link>{" "}
                    and see for yourself!
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Learn more about us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
