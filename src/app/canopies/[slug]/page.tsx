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

  return {
    title: product.title,
    description: `${product.shortDescription} Available for rental in ${site.area}.`,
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
