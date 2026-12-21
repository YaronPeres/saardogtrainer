import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://saardogtrainer.co.il";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${BASE_URL}/vids/new_poster.webp`,
        `${BASE_URL}/logo.webp`,
        `${BASE_URL}/images/DSC02221-1024.webp`,
      ],
    },
    {
      url: `${BASE_URL}/about/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/terms/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/accessibility/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
