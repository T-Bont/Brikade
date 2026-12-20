import { isPromoActive, promo } from "@/lib/site";

export function PromoBanner() {
  if (!isPromoActive()) return null;

  return (
    <div className="border-b border-border bg-olive px-4 py-2.5 text-center text-sm font-medium tracking-wide text-foreground">
      <span className="font-stencil text-[0.65rem] text-accent">
        {promo.label}
      </span>
      <span className="mx-2 text-foreground/40" aria-hidden>
        |
      </span>
      <span>{promo.message}</span>
    </div>
  );
}
