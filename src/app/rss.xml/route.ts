import { getAllBlogPosts } from "@/app/blog/_lib/blog";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getAllBlogPosts();
  const latestModified = posts.reduce(
    (latest, post) =>
      new Date(post.modifiedDate) > new Date(latest)
        ? post.modifiedDate
        : latest,
    new Date(0).toISOString(),
  );

  const items = posts
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${post.slug}`;
      const categories = post.keywords
        .map((keyword) => `<category>${escapeXml(keyword)}</category>`)
        .join("");

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <description>${escapeXml(post.seoDescription)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      ${categories}
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MomentsBase CRM·고객관리 블로그</title>
    <link>${siteUrl}/blog</link>
    <description>CRM, 고객관리, 마케팅과 비즈니스 성장을 위한 실무 인사이트</description>
    <language>ko-KR</language>
    <lastBuildDate>${new Date(latestModified).toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
