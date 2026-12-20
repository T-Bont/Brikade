import Link from "next/link";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { BuildVideo } from "@/components/BuildVideo";
import { CtaLink } from "@/components/CtaLink";
import { organizationId } from "@/components/OrganizationJsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductReviews } from "@/components/ProductReviews";
import { StickyMobileCartBar } from "@/components/StickyMobileCartBar";
import {
  averageRating,
  getVisibleReviews,
} from "@/lib/reviews";
import { formatPrice, type Product } from "@/lib/products";
import {
  commerce,
  isPromoActive,
  promo,
  site,
} from "@/lib/site";

type ProductDetailProps = {
  product: Product;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const productUrl = `${site.url}/products/${product.slug}`;
  const imageUrl = product.mainImage.src.startsWith("http")
    ? product.mainImage.src
    : `${site.url}${product.mainImage.src}`;
  const saleActive =
    product.compareAtPrice != null &&
    product.compareAtPrice > product.price &&
    isPromoActive();
  const visibleReviews = getVisibleReviews(product.slug);
  const realReviews = visibleReviews.filter((r) => !r.placeholder);
  const avg = averageRating(realReviews);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.shortDescription,
      image: imageUrl,
      url: productUrl,
      brand: { "@type": "Brand", name: site.name },
      sku: product.slug,
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: product.price,
        availability: "https://schema.org/InStock",
        url: productUrl,
        seller: { "@id": organizationId },
      },
      ...(avg != null && realReviews.length > 0
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: avg,
              reviewCount: realReviews.length,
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
          name: product.title,
          item: productUrl,
        },
      ],
    },
  ];

  const trustItems = [
    "Free missing/broken piece replacement for life",
    `${commerce.returnWindowDays}-day money-back on unbuilt kits`,
    `Free shipping on orders $${commerce.freeShippingThreshold}+`,
    "Ships to US & Canada",
  ];

  return (
    <div className="pb-28 lg:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
        <Link
          href="/"
          className="-ml-1 inline-flex min-h-11 items-center px-1 text-sm text-muted transition-colors hover:text-accent"
        >
          ← Back home
        </Link>

        <div className="mt-4 grid gap-10 lg:mt-6 lg:grid-cols-2 lg:items-start lg:gap-14">
          <ProductGallery images={product.gallery} />

          <div id="buy-box" className="lg:sticky lg:top-28">
            {product.isNew ? (
              <p className="section-label mb-2">{"// New kit"}</p>
            ) : null}
            <h1 className="font-display text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-4 text-base text-muted leading-relaxed sm:text-lg">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <p className="font-display text-4xl font-bold text-accent">
                {formatPrice(product.price)}
              </p>
              {product.compareAtPrice != null &&
              product.compareAtPrice > product.price ? (
                <p className="pb-1 text-lg text-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </p>
              ) : null}
              {saleActive ? (
                <span className="mb-1 bg-olive px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-foreground">
                  {promo.label}
                </span>
              ) : null}
            </div>
            {saleActive ? (
              <p className="mt-2 text-sm text-muted">
                Sale price ends{" "}
                {new Date(promo.endsAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
                .
              </p>
            ) : null}

            <p className="mt-5 text-sm uppercase tracking-wide text-muted">
              {product.pieceCount.toLocaleString()} pcs · {product.minifigCount}{" "}
              minifigs
            </p>

            <ul className="mt-5 space-y-2 text-sm text-muted leading-relaxed sm:text-base">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span className="text-accent" aria-hidden>
                    ▸
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <AddToCartButton slug={product.slug} />
            </div>

            <ul className="mt-8 space-y-2 border border-border bg-surface px-4 py-4 text-sm text-muted">
              {trustItems.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-olive" aria-hidden>
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="section-label">{"// History"}</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            The 380mm answer
          </h2>
          {product.historyVideo ? (
            <video
              src={product.historyVideo}
              className="mt-6 w-full border border-border"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Archival footage of a Sturmtiger firing its 380mm rocket mortar"
            />
          ) : null}
          <p className="mt-5 text-muted leading-relaxed md:text-lg">
            {product.story}
          </p>
        </div>
      </section>

      <BuildVideo product={product} />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="section-label">{"// What's in the box"}</p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
          Kit contents
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {product.boxContents.map((item) => (
            <li
              key={item}
              className="flex gap-3 border border-border bg-surface px-4 py-3 text-sm text-muted sm:text-base"
            >
              <span className="text-accent" aria-hidden>
                ▸
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-olive/30">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <p className="section-label">{"// Parts promise"}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            One missing piece should never end your build
          </h2>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            Free replacement parts for the life of your kit. Tell us what you
            need, and we ship it. Keep building.
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Tell us",
                text: "Kit name, bag number, and step from the instructions.",
              },
              {
                step: "02",
                title: "We ship free",
                text: "No forms, no runaround. Replacement parts at no charge.",
              },
              {
                step: "03",
                title: "Keep building",
                text: "Finish the kit knowing we've got your back for life.",
              },
            ].map((item) => (
              <li key={item.step}>
                <p className="font-stencil text-accent">{item.step}</p>
                <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <CtaLink href="/contact?topic=parts">Request a part</CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="section-label">{"// Spec sheet"}</p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
          Technical data
        </h2>
        <div className="mt-8 overflow-hidden border border-border">
          <table className="w-full text-left text-sm sm:text-base">
            <tbody>
              {product.specs.map((spec, index) => (
                <tr
                  key={spec.label}
                  className={
                    index % 2 === 0 ? "bg-surface" : "bg-background"
                  }
                >
                  <th className="w-[40%] px-4 py-3.5 font-stencil text-xs font-medium text-accent sm:px-5">
                    {spec.label}
                  </th>
                  <td className="px-4 py-3.5 text-muted sm:px-5">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ProductReviews productSlug={product.slug} />

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="section-label">{"// FAQ"}</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            Questions builders ask
          </h2>
          <div className="mt-8 space-y-3">
            {product.faq.map((item) => (
              <details
                key={item.question}
                className="group border border-border bg-background px-4 py-1 open:pb-4"
              >
                <summary className="cursor-pointer list-none py-3.5 font-display text-lg font-semibold uppercase tracking-wide marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {item.question}
                    <span className="text-accent transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="text-sm text-muted leading-relaxed sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <StickyMobileCartBar
        slug={product.slug}
        price={product.price}
        compareAtPrice={product.compareAtPrice}
        buyBoxId="buy-box"
      />
    </div>
  );
}
