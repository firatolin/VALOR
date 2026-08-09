export const dynamic = "force-static";

import type { MetadataRoute } from "next";

const routes = [
  "",
  "about",
  "products-services",
  "educational-recreational-products",
  "ict-computer-solutions",
  "stationery-supplies",
  "sanitary-products",
  "garment-products",
  "furniture",
  "packaging-solutions",
  "product-showcase",
  "sustainability",
  "testimonials",
  "reviews",
  "projects",
  "resources",
  "contact",
  "request-quote",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://example.com/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
