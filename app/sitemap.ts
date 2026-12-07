import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://spendsmart-pack-go.vercel.app/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
