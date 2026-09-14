import Link from "next/link";
import { CanopyImageView } from "@/components/CanopyImageView";
import type { CanopyProduct } from "@/lib/canopies";

type CanopyProductGridProps = {
  products: CanopyProduct[];
};

export function CanopyProductGrid({ products }: CanopyProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <li
          key={product.slug}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(index, 8) * 0.08}s` }}
        >
          <Link href={`/canopies/${product.slug}`} className="group block">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-border">
                <CanopyImageView
                  image={product.listingImage}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  hoverZoom
                />
              </div>
              <figcaption className="mt-4 text-center font-serif text-xl text-foreground transition-colors group-hover:text-accent md:text-2xl">
                {product.title}
              </figcaption>
            </figure>
          </Link>
        </li>
      ))}
    </ul>
  );
}
