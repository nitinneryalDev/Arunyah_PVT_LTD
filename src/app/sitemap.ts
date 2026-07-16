import type { MetadataRoute } from "next";
import { BLOG_POSTS, DESTINATIONS, SECTORS } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://practicepvtltd.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/tourism",
    "/blog",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-conditions",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: now,
      changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route === "" ? 1 : 0.8,
    })),
    ...SECTORS.map((sector) => ({
      url: `${siteUrl}/services/${sector.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...DESTINATIONS.map((destination) => ({
      url: `${siteUrl}/services/tourism/${destination.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${siteUrl}/blog/${post.id}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
