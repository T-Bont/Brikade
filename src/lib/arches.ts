export type ArchImage = {
  src: string;
  alt: string;
  /** Crop focal point, e.g. "center center", "50% 30%", "center top" */
  objectPosition?: string;
  /** Zoom past the cover crop; 1 = default, 1.15 = zoomed in 15% */
  zoom?: number;
};

export type ArchProduct = {
  slug: string;
  title: string;
  shortDescription: string;
  details: string[];
  mainImage: ArchImage;
  listingImage: ArchImage;
  gallery: ArchImage[];
  /** Lowest rental price in USD (used for display + Product schema) */
  startingPrice?: number;
  /** Marks newly added products on their detail page */
  isNew?: boolean;
};

export function formatStartingPrice(price: number): string {
  return `Starting at just $${price}!`;
}

export const archProducts: ArchProduct[] = [
  {
    slug: "traditional-white",
    title: "Traditional White Arch",
    shortDescription:
      "Classic white vinyl arch with a simple, elegant design.",
    startingPrice: 100,
    details: [
      "Approx. dimensions: 7 ft tall × 5 ft wide",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Arch Traditional White/Review Image 3.webp",
      alt: "Traditional white wedding arch at a ceremony",
    },
    listingImage: {
      src: "/images/Arch Traditional White/Review Image 4.webp",
      alt: "Traditional white wedding arch",
    },
    gallery: [
      {
        src: "/images/Arch Traditional White/Main Image.webp",
        alt: "Traditional white arch ceremony setup",
      },
      {
        src: "/images/Arch Traditional White/Review Image.webp",
        alt: "Traditional white arch with florals",
      },
      {
        src: "/images/Arch Traditional White/Review Image 2.webp",
        alt: "Traditional white arch outdoor wedding",
      },
      {
        src: "/images/Arch Traditional White/Review Image 5.webp",
        alt: "Traditional white arch styled for a wedding",
      },
      {
        src: "/images/Arch Traditional White/Review Image 6.webp",
        alt: "Traditional white arch detail",
      },
      {
        src: "/images/Arch Traditional White/Review Image 7.webp",
        alt: "Traditional white arch at a garden ceremony",
      },
    ],
  },
  {
    slug: "classic-birch",
    title: "Classic Birch Arch",
    shortDescription:
      "Natural birch wood arch, perfect for rustic or boho-themed weddings.",
    startingPrice: 150,
    details: [
      "Cut from actual white birch trees",
      "Approx. dimensions: 7 ft tall × 6 ft wide x 20 in deep",
      "Requires professional setup",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Arch Classic Birch/Main Image.webp",
      alt: "Classic birch wedding arch",
    },
    listingImage: {
      src: "/images/Arch Classic Birch/IconImage.webp",
      alt: "Classic birch arch",
    },
    gallery: [
      {
        src: "/images/Arch Classic Birch/Review Image 1.webp",
        alt: "Classic birch arch ceremony",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 2.webp",
        alt: "Classic birch arch with florals",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 3.webp",
        alt: "Classic birch arch outdoor wedding",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 4.webp",
        alt: "Classic birch arch with draping",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 5.webp",
        alt: "Classic birch arch styled for a wedding",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 6.webp",
        alt: "Classic birch arch detail",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 7.webp",
        alt: "Classic birch arch at a ceremony",
      },
      {
        src: "/images/Arch Classic Birch/Review Image 8.webp",
        alt: "Classic birch arch wedding setup",
      },
    ],
  },
  {
    slug: "modern-wood-beam",
    title: "Modern Wood Beam Arch",
    shortDescription:
      "Hand crafted wood arch, perfect if you are looking for a simple yet elegant theme.",
    isNew: true,
    startingPrice: 100,
    details: [
      "Approx. dimensions: 7.5 ft tall × 7.5 ft wide",
      "Requires professional setup",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Arch Wood Beam/Review Image.webp",
      alt: "Modern wood beam wedding arch",
    },
    listingImage: {
      src: "/images/Arch Wood Beam/Review Image.webp",
      alt: "Modern wood beam arch",
    },
    gallery: [
      {
        src: "/images/Arch Wood Beam/Main Image.webp",
        alt: "Modern wood beam arch ceremony setup",
      },
      {
        src: "/images/Arch Wood Beam/Review Image 3.jpg",
        alt: "Modern wood beam arch ceremony setup",
      },
    ],
  },
  {
    slug: "simple-birch",
    title: "Simple Birch Arch",
    shortDescription:
      "Natural birch wood arch, a perfect alternative to the classic birch arch with a simple and rustic feel.",
    startingPrice: 100,
    details: [
      "Cut from actual white birch trees",
      "Approx. dimensions: 7.5 ft tall × 7.5 ft wide",
      "Requires professional setup",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Arch Birch Single Beam/Review Image 2.webp",
      alt: "Simple birch wedding arch",
    },
    listingImage: {
      src: "/images/Arch Birch Single Beam/Review Image.webp",
      alt: "Simple birch arch",
      objectPosition: "70% center",
    },
    gallery: [
      {
        src: "/images/Arch Birch Single Beam/Review Image 1.webp",
        alt: "Simple birch arch ceremony",
      },
      {
        src: "/images/Arch Birch Single Beam/Review Image 3.webp",
        alt: "Simple birch arch outdoor wedding",
      },
    ],
  },
  {
    slug: "two-piece-flower",
    title: "Two Piece Flower Arch",
    shortDescription:
      "Lush white floral two piece arch with a romantic, asymmetrical design.",
    isNew: true,
    startingPrice: 200,
    details: [
      "Approx. dimensions: 6 ft & 7 ft tall",
      "Requires professional setup",
    ],
    mainImage: {
      src: "/images/arch two piece flower/Review Image 2.jpg",
      alt: "Two piece flower wedding arch",
      objectPosition: "center 70%",
    },
    listingImage: {
      src: "/images/arch two piece flower/Review Image 2.jpg",
      alt: "Two piece flower arch",
      objectPosition: "center 60%",
    },
    gallery: [
      {
        src: "/images/arch two piece flower/Product Image.webp",
        alt: "Two piece flower arch product view",
      },
      {
        src: "/images/arch two piece flower/Product Image White Backdrop.webp",
        alt: "Two piece flower arch on white backdrop",
      },
    ],
  },
];

export function getArchProduct(slug: string): ArchProduct | undefined {
  return archProducts.find((product) => product.slug === slug);
}
