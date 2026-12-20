import type { Product } from "@/lib/products";

export function BuildVideo({ product }: { product: Product }) {
  const { buildVideo } = product;

  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="section-label">{"// Build timelapse"}</p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
          From bag to battlefield
        </h2>
        <div className="relative mt-8 aspect-video overflow-hidden bg-surface">
          {buildVideo ? (
            // Works for .mp4/.webm; a GIF would go in an <img> instead.
            <video
              src={buildVideo}
              className="h-full w-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              aria-label={`${product.title} build timelapse`}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-border px-5 text-center">
              <p className="font-stencil text-sm text-accent">Coming soon</p>
              <p className="text-sm text-muted">Build timelapse video placeholder</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
