import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CanopyProductDetail } from "@/components/CanopyProductDetail";
import { canopyProducts, getCanopyProduct } from "@/lib/canopies";
import { site } from "@/lib/site";

type CanopyProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return canopyProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: CanopyProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getCanopyProduct(slug);

  if (!product) {
    return { title: "Canopy Not Found" };
  }

  const priceNote =
    product.startingPrice != null
      ? ` Starting at $${product.startingPrice}.`
      : "";

  return {
    title: `${product.title} Rental | Wichita, KS`,
    description: `${product.shortDescription}${priceNote} Available for rental in ${site.area}.`,
    alternates: {
      canonical: `/canopies/${product.slug}`,
    },
  };
}

export default async function CanopyProductPage({
  params,
}: CanopyProductPageProps) {
  const { slug } = await params;
  const product = getCanopyProduct(slug);

  if (!product) {
    notFound();
  }

  return <CanopyProductDetail product={product} />;
}
