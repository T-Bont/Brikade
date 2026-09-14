import Image from "next/image";
import type { GalleryItem } from "@/lib/images";

type GalleryGridProps = {
  items: GalleryItem[];
  columns?: 2 | 3;
};

export function GalleryGrid({ items, columns = 3 }: GalleryGridProps) {
  const colClass =
    columns === 2
      ? "sm:grid-cols-2"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid grid-cols-1 gap-5 ${colClass}`}>
      {items.map((item, index) => (
        <li
          key={`${item.src}-${item.caption}-${index}`}
          className="group animate-fade-up"
          style={{ animationDelay: `${Math.min(index, 8) * 0.06}s` }}
        >
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-border">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 text-center font-serif text-lg text-foreground">
              {item.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
