import type { MetadataRoute } from "next";

const siteUrl = "https://santosh-flower-decoration.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/gallery`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
