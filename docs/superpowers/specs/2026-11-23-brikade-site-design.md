# Brikade Sturmtiger Storefront — Design Spec

**Date:** 2026-11-23  
**Status:** Approved for implementation

## Goal

Rebuild the Next.js marketing template into a dark, rugged military-brick storefront for **Brikade**. Launch with one SKU (Sturmtiger), a trustworthy brand voice, a browser cart + Stripe Checkout, and a scroll-scrubbed build timelapse on the product page.

## Pages

| Path | Purpose |
|------|---------|
| `/` | Home: hero, guarantees, featured kit, missing-piece teaser, founder note, reviews, FAQ |
| `/products/sturmtiger` | Full product experience (gallery, buy box, story, timelapse, box contents, guarantee, specs, reviews, FAQ) |
| `/contact` | Contact form (Web3Forms) with topic-specific fields |
| `/policies` | Shipping, returns, parts guarantee, privacy (Stripe + trust) |
| `/checkout/success` | Post-Stripe confirmation; clears cart |
| `/products` | Redirect → `/products/sturmtiger` |

Removed template routes: about, services, start-here, locations, products index.

## Brand & visual system

- **Logo:** `public/brand/brikade-logo.jpg` (shield + BRIKADE wordmark).
- **Palette:** charcoal `#1c1d1b`, surface `#262724`, olive `#5b6b3a`, orange `#f29a1f`, text `#e8e6e0`.
- **Fonts (local woff2):** Barlow Condensed (headings), Barlow (body), Big Shoulders Stencil (section labels).
- **Texture:** subtle grain, stencil labels (`// SPEC SHEET`), thin hazard-style dividers.
- **Mobile:** sticky ATC bar, ≥44px targets, swipe gallery, 16px inputs.

## Trust rules

- No invented social-proof numbers.
- Reviews marked `placeholder: true` render only in development.
- Sale price always shows compare-at + end date; promo banner hides after `endsAt`.

## Commerce

- Client cart in `localStorage` via `CartProvider`.
- `POST /api/checkout` accepts `{ slug, qty }[]` only; server looks up prices.
- Stripe Checkout: US + CA shipping addresses; free shipping above threshold.
- Sturmtiger: **$125** (compare **$185**), Black Friday promo, **1,394** pcs, **6** minifigs.
- No webhook v1 — fulfill from Stripe Dashboard.

## Product page scroll order

1. Gallery + buy box  
2. History story  
3. Scroll-scrubbed build timelapse (stand-in frames until real export)  
4. What's in the box  
5. Missing piece promise → `/contact?topic=parts`  
6. Spec sheet  
7. Reviews (or honest empty state)  
8. FAQ  
9. Sticky mobile ATC bar  

## Guarantees advertised

- Free missing/broken piece replacement for life of kit  
- Money-back return window on unbuilt kits (placeholder days)  
- Founder-reachable support  
- Free shipping over threshold  

## Out of scope (v1)

- Supabase / customer-submitted reviews  
- Stripe webhooks / order emails  
- Multi-product catalog UI beyond data model readiness  
- Real timelapse video assets (ffmpeg export documented in README)
