import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "./blog/_lib/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";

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
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: latestBlogModifiedDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}/terms`,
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
