"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/products";

type ProductGalleryProps = {
  images: ProductImage[];
};

export function ProductGallery({ images }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  if (images.length === 0) return null;

  const step = (dir: number) =>
    setActive((i) => (i + dir + images.length) % images.length);
  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background";

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden bg-surface">
        <div
          className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={`${image.src}-${index}`} className="relative h-full w-full shrink-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${arrow} left-2`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${arrow} right-2`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </>
        )}
      </div>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 md:grid-cols-4 lg:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className={`relative aspect-square w-[28%] min-w-[28%] shrink-0 overflow-hidden border snap-start sm:w-auto sm:min-w-0 ${
              index === active
                ? "border-accent"
                : "border-border hover:border-muted"
            }`}
            aria-label={`View image ${index + 1}`}
            aria-current={index === active ? true : undefined}
          >
            <Image
              src={image.src}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
