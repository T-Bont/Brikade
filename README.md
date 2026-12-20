# Brikade

Dark, rugged military-brick storefront for **Brikade**. Launch SKU: Sturmtiger. Built with Next.js (App Router), TypeScript, Tailwind CSS, Stripe Checkout, and Web3Forms.

## Pages

| Path | Page |
|------|------|
| `/` | Home |
| `/products/sturmtiger` | Sturmtiger product page (gallery, buy box, scroll-scrubbed build, guarantees, reviews, FAQ) |
| `/contact` | Contact form (`?topic=parts` / `?topic=review`) |
| `/policies` | Shipping, returns, parts guarantee, privacy |
| `/checkout/success` | Post-payment confirmation |

`/products` redirects to `/products/sturmtiger`.

## Getting started

```bash
npm install
cp .env.example .env.local
# fill in keys (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WEB3FORMS_KEY=
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

- **Web3Forms** — contact form delivery ([web3forms.com](https://web3forms.com/)).
- **Stripe** — Checkout sessions. Use a test secret key locally. Orders appear in the Stripe Dashboard (no webhook in v1).
- **Site URL** — used for Stripe success/cancel redirects and absolute product images.

## Cart & checkout

- Cart state lives in the browser (`localStorage`) via `CartProvider`.
- `POST /api/checkout` accepts `{ items: [{ slug, qty }] }` only and looks up prices server-side from `src/lib/products.ts`.
- Shipping: US & Canada; free over the threshold in `src/lib/site.ts` → `commerce`.

## Content you should customize

1. `src/lib/site.ts` — email, phone, founder name/note, shipping rates, promo end date.
2. `src/lib/products.ts` — price, specs placeholders, box contents, FAQ.
3. `src/lib/reviews.ts` — add real reviews (`placeholder: false`). Placeholder reviews only show in development.
4. `src/app/policies/page.tsx` — final legal copy before live payments.
5. Product photos in `public/images/sturmtiger/`.
6. Logo in `public/brand/brikade-logo.jpg`.

## Build timelapse video

The product page shows a "Coming soon" placeholder. To use a real video, put an .mp4/.webm in `public/videos/` and set `buildVideo: "/videos/sturmtiger-build.mp4"` on the product in `src/lib/products.ts`. It autoplays muted and loops.

## Fonts

Locally hosted (no Google CDN):

- Barlow — body
- Barlow Condensed — headings
- Big Shoulders Stencil — section labels

Files live in `src/fonts/` with OFL licenses and load via `next/font/local` in `src/app/layout.tsx`.

## Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```
