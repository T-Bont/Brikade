# Bontrager Event Rentals

Marketing website for **Bontrager Event Rentals** — wedding ceremony rentals (arches and canopies) serving Wichita, KS and surrounding areas.

Built with Next.js (App Router), TypeScript, and Tailwind CSS. Layout and page structure mirror a proven ceremony-rental site pattern; brand, copy, and imagery are original (placeholder photos until your inventory shots are ready).

## Pages

| Path | Page |
|------|------|
| `/` | Home |
| `/start-here` | Start Here (planning tips) |
| `/canopies` | Canopies gallery |
| `/arches` | Wedding Arches gallery |
| `/services` | Rental Services |
| `/contact` | Contact / quote form |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Contact form (Web3Forms)

The contact page posts to [Web3Forms](https://web3forms.com/) so inquiries land in your Gmail.

1. Create a free access key at [web3forms.com](https://web3forms.com/) using `bontragereventrentals@gmail.com`.
2. Copy `.env.example` to `.env.local`:

```bash
copy .env.example .env.local
```

3. Paste your key:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key_here
```

4. Restart `npm run dev`.

Without a key, the form still validates and shows a setup message instead of submitting.

## Replacing placeholder images

Product and hero photos currently use Unsplash URLs in [`src/lib/images.ts`](src/lib/images.ts).

To use your own files:

1. Add images under `public/images/` (for example `public/images/arches/white-birch.jpg`).
2. Update the `src` values in `src/lib/images.ts` to paths like `/images/arches/white-birch.jpg`.
3. You can remove the Unsplash `remotePatterns` entry from `next.config.ts` once you no longer load remote images.

Update style captions in the same file (and the style radio options in [`src/lib/site.ts`](src/lib/site.ts)) when your inventory names are final.

## Brand details

- **Business:** Bontrager Event Rentals
- **Area:** Wichita, KS and surrounding areas
- **Email:** bontragereventrentals@gmail.com
