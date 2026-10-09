import { site } from "@/lib/site";

const businessId = `${site.url}/#business`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId,
  name: site.name,
  description: `${site.tagline} Serving ${site.area}.`,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/opengraph-image.jpg`,
  areaServed: site.serviceAreas.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "State",
      name: "Kansas",
    },
  })),
  sameAs: [site.gbpUrl],
  priceRange: "$$",
};

export function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export { businessId };
