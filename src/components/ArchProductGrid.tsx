import Link from "next/link";
import { CanopyImageView } from "@/components/CanopyImageView";
import type { ArchProduct } from "@/lib/arches";

type ArchProductGridProps = {
  products: ArchProduct[];
};

export function ArchProductGrid({ products }: ArchProductGridProps) {
  return (
    <ul className="flex flex-wrap justify-center gap-8">
      {products.map((product, index) => (
        <li
          key={product.slug}
          className="animate-fade-up w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          style={{ animationDelay: `${Math.min(index, 8) * 0.08}s` }}
        >
          <Link href={`/arches/${product.slug}`} className="group block">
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
