export const site = {
  name: "Magnolia Events",
  shortName: "Magnolia",
  area: "Wichita, KS and surrounding areas",
  email: "magnoliaeventsks@gmail.com",
  phone: "+1 (316) 804-8674",
  phoneHref: "tel:+13168048674",
  tagline: "Wedding Ceremony Rentals. Arches, Canopies & More.",
  url: "https://www.magnoliaeventsks.com",
  gbpUrl: "https://share.google/nfY33wGMirlHIPIWn",
  serviceAreas: [
    "Wichita",
    "Maize",
    "Newton",
    "Andover",
    "Haysville",
    "Derby",
    "Augusta",
    "Goddard",
    "Valley Center",
    "El Dorado",
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/start-here", label: "Start Here" },
  { href: "/canopies", label: "Canopies" },
  { href: "/arches", label: "Wedding Arches" },
  { href: "/services", label: "Rental Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const styleOptions = [
  "Traditional White Arch",
  "Classic Birch Arch",
  "Modern Wood Beam Arch",
  "Simple Birch Arch",
  "Two Piece Flower Arch",
  "White Birch Canopy",
  "Cedar Canopy",
  "Copper Canopy",
  "Custom / Other",
] as const;
