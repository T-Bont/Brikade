import { site } from "@/lib/site";

const organizationId = `${site.url}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  description: site.tagline,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/brand/brikade-logo.jpg`,
  image: `${site.url}/opengraph-image.jpg`,
};

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export { organizationId };
