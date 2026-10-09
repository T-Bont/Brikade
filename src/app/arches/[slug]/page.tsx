import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchProductDetail } from "@/components/ArchProductDetail";
import { archProducts, getArchProduct } from "@/lib/arches";
import { site } from "@/lib/site";

type ArchProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return archProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ArchProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getArchProduct(slug);

  if (!product) {
    return { title: "Arch Not Found" };
  }

  const priceNote =
    product.startingPrice != null
      ? ` Starting at $${product.startingPrice}.`
      : "";

  return {
    title: `${product.title} Rental | Wichita, KS`,
    description: `${product.shortDescription}${priceNote} Available for rental in ${site.area}.`,
    alternates: {
      canonical: `/arches/${product.slug}`,
    },
  };
}

export default async function ArchProductPage({
  params,
}: ArchProductPageProps) {
  const { slug } = await params;
  const product = getArchProduct(slug);

  if (!product) {
    notFound();
  }

  return <ArchProductDetail product={product} />;
}
