export type ProductImage = {
  src: string;
  alt: string;
  objectPosition?: string;
  zoom?: number;
};

export type Product = {
  slug: string;
  title: string;
  shortDescription: string;
  story: string;
  details: string[];
  mainImage: ProductImage;
  listingImage: ProductImage;
  gallery: ProductImage[];
  /** Historical photo revealed by dragging over the home page featured image. */
  realLifeImage: ProductImage;
  /** Home page hero slideshow. Mix staged and real photos; they crossfade every 3s. */
  heroImages: ProductImage[];
  /** Current sale / list price in USD */
  price: number;
  /** Struck-through original price in USD */
  compareAtPrice?: number;
  pieceCount: number;
  minifigCount: number;
  boxContents: string[];
  specs: { label: string; value: string }[];
  faq: { question: string; answer: string }[];
  /** Public path to the build timelapse video (e.g. "/videos/sturmtiger-build.mp4"). Placeholder shows when unset. */
  buildVideo?: string;
  /** Public path to archival footage shown in the product history section. */
  historyVideo?: string;
  isNew?: boolean;
};

const sturmtigerGallery: ProductImage[] = [
  {
    src: "/images/sturmtiger/1.webp",
    alt: "Sturmtiger military brick kit, front three-quarter view with commander figure",
  },
  {
    src: "/images/sturmtiger/4.webp",
    alt: "Sturmtiger cutaway showing interior cabin, engine, and articulated main gun",
  },
  {
    src: "/images/sturmtiger/5.webp",
    alt: "Sturmtiger brick kit, detail of the 380mm mortar barrel",
  },
  {
    src: "/images/sturmtiger/6.webp",
    alt: "Sturmtiger brick kit, running gear and track detail",
  },
  {
    src: "/images/sturmtiger/7.webp",
    alt: "Sturmtiger brick kit, top view of casemate and hatch",
  },
  {
    src: "/images/sturmtiger/dimensions.jpg",
    alt: "Sturmtiger brick kit finished build with dimensions: 9 1/16 in long, 5 3/8 in wide, 5 1/4 in tall including rear loading crane",
  },
];

export const products: Product[] = [
  {
    slug: "sturmtiger",
    title: "Sturmtiger",
    shortDescription:
      "1,394-piece display-grade heavy SPG kit with 6 minifigs. Rare. Brutal. Unmistakable.",
    story:
      "When the Wehrmacht needed to blast fortified positions, they welded a naval rocket mortar onto a Tiger I chassis. The result: the Sturmtiger, a 65-ton siege weapon that could demolish buildings with a single 380mm shot. Only 18 were ever built. Rare. Brutal. Unmistakable. Now it's yours to build.",
    price: 125,
    compareAtPrice: 185,
    pieceCount: 1394,
    minifigCount: 6,
    isNew: true,
    details: [
      "1,394 premium bricks",
      "6 minifigures included",
      "Full-color step-by-step instructions",
      "Display-grade detail: articulated 380mm mortar, removable engine, loading crane, loadable shell",
      "Compatible with major brick brands including LEGO",
    ],
    boxContents: [
      "1,394 precision bricks",
      "6 minifigures (crew & infantry)",
      "Full-color printed instruction manual",
      "Brick-built 380mm rocket projectile",
      "Rear loading crane assembly",
      "Side tools and hull details",
    ],
    specs: [
      { label: "Scale", value: "1:28" },
      { label: "Pieces", value: "1,394" },
      { label: "Minifigs", value: "6" },
      { label: "Build time", value: "6–8 hours (typical)" },
      {
        label: "Finished size",
        value:
          '9 1/16" L × 5 3/8" W × 5 1/4" H (height includes rear loading crane)',
      },
      { label: "Age", value: "14+" },
    ],
    faq: [
      {
        question: "How fast will my order arrive?",
        answer:
          "Orders typically ship within 1–3 business days. US delivery is usually 3–7 days after shipping; Canada 5–10. You'll get tracking by email. Free shipping on orders of $85 and up.",
      },
      {
        question: "What if a piece is missing or breaks?",
        answer:
          "Email us the kit, bag number, and step. We ship a free replacement for the life of your kit. No forms, no runaround. Use the contact form with topic “Missing or broken piece.”",
      },
      {
        question: "Can I return it?",
        answer:
          "Yes. Unbuilt kits can be returned within 30 days of delivery for a full refund. See our Policies page for full terms.",
      },
      {
        question: "Do I need glue, paint, or tools?",
        answer:
          "No. Every piece snaps together. Clear instructions, organized bags, no mess.",
      },
      {
        question: "Is this a LEGO set?",
        answer:
          "No. LEGO doesn't make military sets. Brikade sells military brick model kits chosen for detail, scale, and history. Pieces are compatible with major brick brands.",
      },
    ],
    mainImage: sturmtigerGallery[0],
    listingImage: sturmtigerGallery[0],
    gallery: sturmtigerGallery,
    heroImages: sturmtigerGallery,
    realLifeImage: {
      src: "/images/sturmtiger/real-life.jpg",
      alt: "Historical black-and-white photo of a real Sturmtiger with its 380mm rocket mortar",
    },
    historyVideo: "/videos/sturmtiger-shooting.mp4",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}