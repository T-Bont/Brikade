import Link from "next/link";
import { CanopyImageView } from "@/components/CanopyImageView";
import { CtaLink } from "@/components/CtaLink";
import type { ArchProduct } from "@/lib/arches";

type ArchProductDetailProps = {
  product: ArchProduct;
};

const startingPrices: Record<string, string> = {
  "traditional-white": "Starting at just $100!",
  "two-piece-flower": "Starting at just $200!",
  "simple-birch": "Starting at just $100!",
  "classic-birch": "Starting at just $150!",
  "modern-wood-beam": "Starting at just $100!",
};

export function ArchProductDetail({ product }: ArchProductDetailProps) {
  return (
    <div className="pb-20">
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <Link
          href="/arches"
          className="animate-fade-up -ml-1 inline-flex min-h-11 items-center px-1 text-sm text-muted transition-colors hover:text-accent"
        >
          ← Back to arches
        </Link>

        <div className="mt-4 grid gap-10 lg:mt-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="animate-fade-up relative aspect-square overflow-hidden bg-border">
            <CanopyImageView
              image={product.mainImage}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="animate-fade-up delay-1">
            {product.isNew && (
              <p className="mb-2 text-xl font-medium tracking-wide text-accent italic uppercase sm:mb-3 sm:text-2xl">
                New Addition
              </p>
            )}
            <h1 className="font-serif text-3xl text-foreground sm:text-4xl md:text-5xl">
              {product.title}
            </h1>
            <p className="mt-4 text-base text-muted leading-relaxed sm:mt-5 sm:text-lg">
              {product.shortDescription}
            </p>
            {startingPrices[product.slug] && (
              <p className="mt-5 inline-flex w-fit max-w-full items-center rounded-full bg-cta px-5 py-2.5 text-sm font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(42,41,38,0.12)] sm:text-base">
                {startingPrices[product.slug]}
              </p>
            )}
            <ul className="mt-6 space-y-2 text-muted leading-relaxed">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span aria-hidden className="text-accent">
                    •
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaLink href="/contact">Contact Us</CtaLink>
            </div>
          </div>
        </div>
      </section>

      {product.gallery.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 md:px-8">
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {product.gallery.map((image, index) => (
              <li
                key={image.src}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(index, 8) * 0.06}s` }}
              >
                <div className="relative aspect-square overflow-hidden bg-border">
                  <CanopyImageView
                    image={image}
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
