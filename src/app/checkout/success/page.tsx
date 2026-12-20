import type { Metadata } from "next";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";
import { CtaLink } from "@/components/CtaLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 text-center md:px-8 md:py-24">
      <ClearCartOnSuccess />
      <p className="section-label">{"// Order received"}</p>
      <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide text-foreground md:text-5xl">
        Thank you, builder
      </h1>
      <p className="mt-5 text-muted leading-relaxed">
        Your payment went through. You&apos;ll get a receipt from Stripe by
        email. We&apos;ll pack your kit and send tracking as soon as it ships.
      </p>
      <p className="mt-4 text-sm text-muted">
        Questions?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-accent underline decoration-accent/40 underline-offset-4"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CtaLink href="/products/sturmtiger">Back to Sturmtiger</CtaLink>
        <CtaLink href="/" variant="ghost">
          Home
        </CtaLink>
      </div>
    </div>
  );
}
