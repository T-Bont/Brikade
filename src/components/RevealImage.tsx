"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProductImage } from "@/lib/products";

type RevealImageProps = {
  base: ProductImage;
  reveal: ProductImage;
};

const START = 14;

/** Drag the handle right to wipe the `reveal` photo over the `base` image. */
export function RevealImage({ base, reveal }: RevealImageProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(START);
  const [touched, setTouched] = useState(false);

  const moveTo = (clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
    setTouched(true);
  };

  return (
    <div
      ref={boxRef}
      className="relative aspect-square select-none overflow-hidden bg-surface"
    >
      <Image
        src={base.src}
        alt={base.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={reveal.src}
          alt={reveal.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          draggable={false}
        />
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Drag to reveal the real-life vehicle"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        className="absolute top-0 bottom-0 z-10 flex w-11 -translate-x-1/2 cursor-ew-resize items-center justify-center outline-none focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-white"
        style={{ left: `${pos}%`, touchAction: "none" }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          moveTo(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX);
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          setTouched(true);
          setPos((p) =>
            Math.min(100, Math.max(0, p + (e.key === "ArrowRight" ? 5 : -5))),
          );
        }}
      >
        <span className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" />
        <span className="pointer-events-none relative flex h-11 w-11 items-center justify-center rounded-full bg-accent text-background shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>

      {!touched && (
        <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-background/85 px-3 py-1.5 font-stencil text-xs text-accent backdrop-blur">
          Drag to reveal real life
        </p>
      )}
    </div>
  );
}
