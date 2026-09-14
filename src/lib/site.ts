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
  "White Birch Canopy (4-legged, larger structure)",
  "Cedar Canopy",
  "Contemporary Copper Canopy",
  "White Birch Arch (smaller, 2-legged structure)",
  "Traditional White Arch",
  "Dark Wood Arbor",
  "Custom / Other",
] as const;
