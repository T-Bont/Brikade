export const site = {
  name: "Bontrager Event Rentals",
  shortName: "Bontrager",
  area: "Wichita, KS and surrounding areas",
  email: "bontragereventrentals@gmail.com",
  tagline: "Wedding Ceremony Rentals. Arches, Canopies & More.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/start-here", label: "Start Here" },
  { href: "/canopies", label: "Canopies" },
  { href: "/arches", label: "Wedding Arches" },
  { href: "/services", label: "Rental Services" },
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
