export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

/** Placeholder Unsplash ceremony photos — swap with files in /public/images later. */
export const heroImage = {
  src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80",
  alt: "Outdoor wedding ceremony with an arch backdrop",
};

export const canopyHeroImage = {
  src: "/images/Chuppah Birch/Main Image.webp",
  alt: "White birch wedding canopy at a ceremony",
  /** Horizontal and vertical crop focus — e.g. "center center", "50% 30%", "75% 10%" */
  objectPosition: "center 68%",
};

export const categoryImages = {
  canopies: {
    src: "/images/Chuppah Cedar/Review Image 5.webp",
    alt: "White birch wedding canopy at a ceremony",
  },
  arches: {
    src: "/images/Arch Traditional White/Main Image.webp",
    alt: "Traditional white wedding arch",
  },
};

export const archGallery: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    alt: "Floral wedding arch at an outdoor ceremony",
    caption: "Traditional White",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    alt: "Wood wedding arbor with flowers",
    caption: "Dark Wood",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    alt: "Natural birch-style arch with greenery",
    caption: "White Birch",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
    alt: "Classic white arch at a garden ceremony",
    caption: "White Traditional",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
    alt: "Ceremony structure with hanging florals",
    caption: "Dark Wood",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Guests facing a ceremony arch",
    caption: "White Birch",
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    alt: "Intimate ceremony backdrop",
    caption: "Dark Wood",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    alt: "Soft floral wedding arch",
    caption: "Traditional White",
  },
];

export const recentWeddingGallery: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    alt: "Recent wedding ceremony seating",
    caption: "Recent Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
    alt: "Recent wedding canopy detail",
    caption: "Recent Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    alt: "Couple at recent ceremony",
    caption: "Recent Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Outdoor ceremony from a recent wedding",
    caption: "Recent Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    alt: "Floral details from a recent wedding",
    caption: "Recent Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    alt: "Arch floral installation",
    caption: "Recent Wedding",
  },
];
