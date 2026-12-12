import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://letsgocode.pl/", changeFrequency: "monthly", priority: 1 },
    { url: "https://letsgocode.pl/polityka-prywatnosci", changeFrequency: "yearly", priority: 0.3 },
  ];
}
