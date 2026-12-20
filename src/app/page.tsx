import Image from "next/image";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { CtaLink } from "@/components/CtaLink";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { RevealImage } from "@/components/RevealImage";
import { ProductReviews } from "@/components/ProductReviews";
import { formatPrice, products } from "@/lib/products";
import { commerce, site } from "@/lib/site";

const featured = products[0];

const guarantees = [
  {
    title: "Parts for life",
    text: "Missing or broken piece? We replace it free for the life of your kit.",
  },
  {
    title: `${commerce.returnWindowDays}-day returns`,
    text: "Unbuilt kits come back for a full refund within the return window.",
  },
  {
    title: "Free shipping threshold",
    text: `Orders $${commerce.freeShippingThreshold}+ ship free to the US (Canada rates at checkout).`,
  },
  {
    title: "Founder support",
    text: "Questions go to a real person, not a ticket black hole.",
  },
] as const;

const faqs = [
  {
    question: "Is Brikade LEGO?",
    answer:
      "No. We sell military brick model kits compatible with major brick brands. LEGO doesn't make military sets.",
  },
  {
    question: "Where do you ship?",
    answer: "United States and Canada for launch. More regions may follow.",
  },
  {
    question: "What if a piece is missing?",
    answer:
      "Tell us the kit, bag, and step. We ship a free replacement for the life of the kit.",
  },
] as const;

export default function HomePage() {
  const onSale =
    featured &&
    featured.compareAtPrice != null &&
    featured.compareAtPrice > featured.price;

  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-10 md:min-h-[calc(100svh-5rem)] md:grid-cols-[1.05fr_1fr] md:gap-12 md:px-8 md:py-14">
        <div>
          <div className="hazard-rule animate-fade-up w-24" aria-hidden />
          <p className="section-label animate-fade-up mt-4">
            {"// Display-grade military brick kits"}
          </p>
          <h1 className="animate-fade-up delay-1 mt-4 font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
            Rare armor.{" "}
            <span className="text-accent">Built brick by brick.</span>
          </h1>
          <p className="animate-fade-up delay-2 mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            The WWII heavy armor history buffs always wanted in bricks. Clear
            instructions, sturdy parts, and free replacement pieces for the life
            of your kit.
          </p>
          <div className="animate-fade-up delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={`/products/${featured.slug}`}>
              Shop the {featured.title}
            </CtaLink>
            <CtaLink href="#guarantees" variant="ghost">
              Our Guarantee
            </CtaLink>
          </div>
          <ul className="animate-fade-up delay-3 mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <li><span className="text-accent">✓</span> Free parts for life</li>
            <li><span className="text-accent">✓</span> {commerce.returnWindowDays}-day returns</li>
            <li><span className="text-accent">✓</span> Ships from the US</li>
          </ul>
        </div>

        <div className="animate-fade-in delay-2 relative pb-0 md:pb-12">
          <HeroSlideshow images={featured.heroImages} />
          <div className="relative z-10 -mt-8 mx-3 border border-border border-t-accent border-t-2 bg-surface-raised p-4 shadow-xl md:absolute md:bottom-0 md:-left-8 md:right-8 md:mx-0 md:mt-0">
            <p className="font-stencil text-xs text-accent">
              {featured.isNew ? "Kit No. 001 · New" : "Kit No. 001"}
            </p>
            <p className="mt-1 font-display text-2xl font-bold uppercase tracking-wide">
              {featured.title}
            </p>
            <p className="text-xs uppercase tracking-wide text-muted">
              Heavy SPG · {featured.pieceCount.toLocaleString("en-US")} pcs · {featured.minifigCount} minifigs
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-3xl font-bold text-accent">
                  {formatPrice(featured.price)}
                </span>
                {onSale && featured.compareAtPrice != null ? (
                  <>
                    <span className="text-base text-muted line-through">
                      {formatPrice(featured.compareAtPrice)}
                    </span>
                    <span className="bg-olive px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      Sale
                    </span>
                  </>
                ) : null}
              </div>
              <AddToCartButton slug={featured.slug} showQty={false} className="w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </section>
      <section
        id="guarantees"
        className="border-b border-border bg-surface scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="section-label text-center">{"// Standing orders"}</p>
          <h2 className="mt-3 text-center font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            Built on trust
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((item) => (
              <article key={item.title}>
                <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="section-label">{"// Featured kit"}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
          <RevealImage base={featured.listingImage} reveal={featured.realLifeImage} />
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              {featured.story.slice(0, 220)}…
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="font-display text-2xl font-bold text-accent">
                {formatPrice(featured.price)}
              </p>
              {onSale && featured.compareAtPrice != null ? (
                <>
                  <span className="text-base font-normal text-muted line-through">
                    {formatPrice(featured.compareAtPrice)}
                  </span>
                  <span className="bg-olive px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-foreground">
                    Sale
                  </span>
                </>
              ) : null}
            </div>
            <p className="mt-2 text-sm uppercase tracking-wide text-muted">
              {featured.pieceCount.toLocaleString()} pcs ·{" "}
              {featured.minifigCount} minifigs
            </p>
            <div className="mt-8">
              <CtaLink href={`/products/${featured.slug}`}>
                View kit details
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-olive/25">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <p className="section-label">{"// Parts promise"}</p>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
                Missing a piece? We replace it free.
              </h2>
              <p className="mt-4 max-w-xl text-muted leading-relaxed">
                For the life of your kit. Tell us the bag and step, and we
                ship the part. No forms. No runaround.
              </p>
            </div>
            <div>
              <CtaLink href="/contact?topic=parts" fullWidth>
                Request a part
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12">
          <Image
            src="/images/founder.jpg"
            alt="The Brikade founder with a finished Sturmtiger brick kit"
            width={2316}
            height={3088}
            className="mx-auto w-full max-w-[280px] border border-border md:max-w-none"
            sizes="280px"
          />
          <div>
            <p className="section-label">{"// From the founder"}</p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide">
              A note from {site.founderName}
            </h2>
            <p className="mt-5 max-w-2xl text-muted leading-relaxed md:text-lg">
              {site.founderNote}
            </p>
            <p className="mt-4 text-sm uppercase tracking-wide text-accent">
              {site.founderName}, Founder of Brikade
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <ProductReviews productSlug={featured.slug} />
      </div>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="section-label">{"// FAQ"}</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            Quick answers
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group border border-border bg-background px-4 open:pb-4"
              >
                <summary className="cursor-pointer list-none py-3.5 font-display text-lg font-semibold uppercase tracking-wide [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {item.question}
                    <span className="text-accent group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="text-sm text-muted leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-20">
          <p className="section-label">{"// Coming soon"}</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            More kits are on the way
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Want first dibs on the next build? Drop us a line and we&apos;ll
            keep it human and infrequent.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaLink href="/contact">Contact Brikade</CtaLink>
            <a
              href={`mailto:${site.email}?subject=Notify%20me%20about%20new%20kits`}
              className="inline-flex min-h-11 items-center justify-center border border-border px-7 text-sm font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Email for updates
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
