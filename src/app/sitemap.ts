import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "./blog/_lib/blog";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllBlogPosts();
  const latestBlogModifiedDate = posts.reduce<string | undefined>(
    (latest, post) =>
      !latest || new Date(post.modifiedDate) > new Date(latest)
        ? post.modifiedDate
        : latest,
    undefined,
  );

  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
      images: [new URL("/service.png", siteUrl).toString()],
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: latestBlogModifiedDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/documents/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}/documents/terms`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.modifiedDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(post.thumbnailUrl
        ? { images: [new URL(post.thumbnailUrl, siteUrl).toString()] }
        : {}),
    })),
  ];
}
