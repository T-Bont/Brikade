import Link from "next/link";
import { CanopyImageView } from "@/components/CanopyImageView";
import { CtaLink } from "@/components/CtaLink";
import { businessId } from "@/components/LocalBusinessJsonLd";
import {
  formatStartingPrice,
  type ArchProduct,
} from "@/lib/arches";
import { site } from "@/lib/site";

type ArchProductDetailProps = {
  product: ArchProduct;
};

export function ArchProductDetail({ product }: ArchProductDetailProps) {
  const productUrl = `${site.url}/arches/${product.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.shortDescription,
      image: product.mainImage.src.startsWith("http")
        ? product.mainImage.src
        : `${site.url}${product.mainImage.src}`,
      url: productUrl,
      brand: {
        "@type": "Brand",
        name: site.name,
      },
      ...(product.startingPrice != null
        ? {
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: product.startingPrice,
              availability: "https://schema.org/InStock",
              url: productUrl,
              seller: { "@id": businessId },
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: site.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Wedding Arch Rentals",
          item: `${site.url}/arches`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: product.title,
          item: productUrl,
        },
      ],
    },
  ];

  return (
    <div className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
            {product.startingPrice != null && (
              <p className="mt-5 inline-flex w-fit max-w-full items-center rounded-full bg-cta px-5 py-2.5 text-sm font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(42,41,38,0.12)] sm:text-base">
                {formatStartingPrice(product.startingPrice)}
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
