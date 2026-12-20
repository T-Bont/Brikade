"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProductImage } from "@/lib/products";

const INTERVAL_MS = 3000;

export function HeroSlideshow({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  // Hover (mouse) or finger held down (touch) freezes the current image.
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || images.length < 2) return;
    // Keyed on `active` so tapping a dot restarts the 3s countdown.
    const t = setTimeout(
      () => setActive((i) => (i + 1) % images.length),
      INTERVAL_MS,
    );
    return () => clearTimeout(t);
  }, [active, paused, reducedMotion, images.length]);

  if (images.length === 0) return null;

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden border border-border bg-surface sm:aspect-square"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <Image
          key={`${image.src}-${index}`}
          src={image.src}
          alt={image.alt}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 100vw, 45vw"
          aria-hidden={index !== active}
          className={`object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-accent" aria-hidden />
      <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 border-r-2 border-t-2 border-accent" aria-hidden />
      <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-accent" aria-hidden />
      <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-accent" aria-hidden />

      {images.length > 1 && (
        <div className="absolute left-1/2 top-2 z-10 flex -translate-x-1/2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active ? true : undefined}
              className="flex h-11 w-6 items-center justify-center"
            >
              <span
                className={`h-1.5 w-4 transition-colors ${
                  index === active ? "bg-accent" : "bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
