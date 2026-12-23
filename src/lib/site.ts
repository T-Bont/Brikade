export const site = {
  name: "Brikade",
  shortName: "Brikade",
  tagline: "Military brick kits built for display, and backed for life.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shopbrikade.com",
  email: "support@shopbrikade.com",
  phone: "+1 (316) 804-8674",
  phoneHref: "tel:+13168048674",
  founderName: "Tyler",
  founderNote:
    "I started Brikade because I want military brick kits you can trust: sturdy parts, clear instructions, and a human on the other end when a piece goes missing. If something isn't right, tell me and I'll make it right.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products/sturmtiger", label: "Sturmtiger" },
  { href: "/contact", label: "Contact" },
] as const;

export const commerce = {
  currency: "usd",
  freeShippingThreshold: 85,
  shippingRates: {
    us: 899,
    ca: 1499,
  },
  /** Allowed Stripe Checkout shipping countries */
  allowedCountries: ["US", "CA"] as const,
  returnWindowDays: 30,
} as const;

/** Hide the top banner automatically after this ISO date. */
export const promo = {
  label: "Black Friday",
  message: "Sturmtiger is $125 (was $185). Sale ends Dec 1.",
  endsAt: "2026-12-02T06:00:00.000Z",
} as const;

export function isPromoActive(now = new Date()): boolean {
  return now.getTime() < new Date(promo.endsAt).getTime();
}

export function formatMoney(centsOrDollars: number, asCents = false): string {
  const dollars = asCents ? centsOrDollars / 100 : centsOrDollars;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: dollars % 1 === 0 ? 0 : 2,
  }).format(dollars);
}
