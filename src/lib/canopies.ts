export type CanopyImage = {
  src: string;
  alt: string;
  /** Crop focal point — e.g. "center center", "50% 30%", "center top" */
  objectPosition?: string;
  /** Zoom past the cover crop — 1 = default, 1.15 = zoomed in 15% */
  zoom?: number;
};

export type CanopyProduct = {
  slug: string;
  title: string;
  shortDescription: string;
  details: string[];
  mainImage: CanopyImage;
  listingImage: CanopyImage;
  gallery: CanopyImage[];
};

export const canopyProducts: CanopyProduct[] = [
  {
    slug: "white-birch",
    title: "White Birch Canopy",
    shortDescription:
      "Square birch wood frame, ideal for Jewish ceremonies or elegant outdoor weddings.",
    details: [
      "Cut from actual white birch trees",
      "Approx. dimensions: 7 ft tall × 7 ft wide",
      "Requires professional setup",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Chuppah Birch/Review Image 3.webp",
      alt: "White birch wedding canopy on a wooden dock",
      objectPosition: "center 93%",
    },
    listingImage: {
      src: "/images/Chuppah Birch/Review Image 2.webp",
      alt: "White birch canopy at a wedding ceremony",
      zoom: 1.3,
    },
    gallery: [
      {
        src: "/images/Chuppah Birch/Main Image.webp",
        alt: "White birch canopy ceremony setup",
        objectPosition: "center 80%",
      },
      {
        src: "/images/Chuppah Birch/Review Image.webp",
        alt: "Couple under a white birch canopy",
      },
      {
        src: "/images/Chuppah Birch/Review Image 2.webp",
        alt: "White birch canopy on the beach",
      },
      {
        src: "/images/Chuppah Birch/Review Image 3.webp",
        alt: "White birch canopy with floral draping",
      },
      {
        src: "/images/Chuppah Birch/Review Image 4.webp",
        alt: "White birch canopy at an evening ceremony",
      },
      {
        src: "/images/Chuppah Birch/Review Image 5.webp",
        alt: "White birch canopy with white fabric and florals",
      },
    ],
  },
  {
    slug: "cedar",
    title: "Cedar Canopy",
    shortDescription: "Sturdy cedar frame with a rich, warm finish.",
    details: [
      "Approx. dimensions: 7 ft tall × 7 ft wide",
      "Requires professional setup",
      "Easy to customize with floral arrangement or draping",
    ],
    mainImage: {
      src: "/images/Chuppah Cedar/Main Image.jpg",
      alt: "Cedar wedding canopy at a ceremony",
    },
    listingImage: {
      src: "/images/Chuppah Cedar/Review Image 5.webp",
      alt: "Cedar canopy with floral arrangement by a lake",
      zoom: 1.2,
    },
    gallery: [
      {
        src: "/images/Chuppah Cedar/Review Image 1.jpg",
        alt: "Cedar canopy ceremony detail",
      },
      {
        src: "/images/Chuppah Cedar/Review Image 2.jpg",
        alt: "Cedar canopy with floral decorations",
      },
      {
        src: "/images/Chuppah Cedar/Review Image 3.webp",
        alt: "Cedar canopy outdoor wedding",
      },
      {
        src: "/images/Chuppah Cedar/Review Image 4.webp",
        alt: "Cedar canopy with draping",
      },
      {
        src: "/images/Chuppah Cedar/Review Image 5.webp",
        alt: "Cedar canopy ceremony setup",
      },
      {
        src: "/images/Chuppah Cedar/Review Image 6.webp",
        alt: "Cedar canopy with greenery",
      },
    ],
  },
  {
    slug: "copper",
    title: "Copper Canopy",
    shortDescription:
      "Use with or without a canopy, tallis, draping, etc.",
    details: [
      "Approx. dimensions: 7 ft tall, 7 ft wide, 6 ft deep",
      "Add flowers to the legs and cross-bars for a custom look that matches your decor",
    ],
    mainImage: {
      src: "/images/Chuppah Copper/Review Image 4.webp",
      alt: "Copper wedding canopy with floral accents",
    },
    listingImage: {
      src: "/images/Chuppah Copper/Main Image.webp",
      alt: "Copper canopy with white draping and florals",
    },
    gallery: [
      {
        src: "/images/Chuppah Copper/Main Image.webp",
        alt: "Copper canopy structure",
      },
      {
        src: "/images/Chuppah Copper/Review Image.webp",
        alt: "Copper canopy ceremony",
      },
      {
        src: "/images/Chuppah Copper/Review Image 2.webp",
        alt: "Copper canopy with draping",
      },
      {
        src: "/images/Chuppah Copper/Review Image 5.webp",
        alt: "Copper canopy floral styling",
      },
      {
        src: "/images/Chuppah Copper/Review Image 6.webp",
        alt: "Copper canopy outdoor wedding",
      },
      {
        src: "/images/Chuppah Copper/Review Image 7.webp",
        alt: "Copper canopy detail",
      },
      {
        src: "/images/Chuppah Copper/REview Image 8.webp",
        alt: "Copper canopy with ceremony decor",
      },
    ],
  },
];

export function getCanopyProduct(slug: string): CanopyProduct | undefined {
  return canopyProducts.find((product) => product.slug === slug);
}
