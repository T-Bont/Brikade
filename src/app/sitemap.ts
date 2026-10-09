import type { MetadataRoute } from "next";
import { archProducts } from "@/lib/arches";
import { canopyProducts } from "@/lib/canopies";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/start-here",
    "/canopies",
    "/arches",
    "/services",
    "/contact",
    "/about",
    "/wichita-ks/wedding-arch-rentals",
    "/wichita-ks/wedding-canopy-rentals",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/wichita-ks") ? 0.9 : 0.7,
  }));

  const archEntries: MetadataRoute.Sitemap = archProducts.map((product) => ({
    url: `${site.url}/arches/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const canopyEntries: MetadataRoute.Sitemap = canopyProducts.map((product) => ({
    url: `${site.url}/canopies/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...archEntries, ...canopyEntries];
}
