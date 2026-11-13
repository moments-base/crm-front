import { siteUrl } from "@/lib/site";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "@/components/ui/icons";
import { getBlogPost, getAllBlogPosts } from "@/app/blog/_lib/blog";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: "포스트를 찾을 수 없습니다",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `/blog/${post.slug}`;

  return {
    title: { absolute: post.seoTitle.endsWith(" | MomentsBase") ? post.seoTitle : `${post.seoTitle} | MomentsBase` },
    description: post.seoDescription,
    authors: [{ name: post.author }],
    keywords: post.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      modifiedTime: post.modifiedDate,
      authors: [post.author],
      tags: post.keywords,
      ...(post.thumbnailUrl
        ? {
            images: [
              {
                url: post.thumbnailUrl,
                width: 1200,
                height: 630,
                alt: post.seoTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      ...(post.thumbnailUrl ? { images: [post.thumbnailUrl] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([
    getBlogPost(slug),
    getAllBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    url: postUrl,
    inLanguage: "ko-KR",
    isPartOf: { "@id": `${siteUrl}/blog#blog` },
    headline: post.title,
    alternativeHeadline: post.seoTitle,
    description: post.seoDescription,
    datePublished: post.date,
    dateModified: post.modifiedDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "MomentsBase",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon.png`,
      },
    },
    ...(post.thumbnailUrl
      ? { image: new URL(post.thumbnailUrl, siteUrl).toString() }
      : {}),
    ...(post.keywords.length ? { keywords: post.keywords.join(", ") } : {}),
  };

  return (
    <div className="min-h-screen bg-white py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 본문 컨테이너 (리스트 페이지와 동일한 max-w-4xl, px-4 sm:px-6) */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* 상단 네비게이션 */}
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#224248] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>인사이트 목록으로</span>
          </Link>
        </div>

        <article className="w-full">
          {/* 포스트 헤더 (리스트 헤더와 동일한 구분선 및 패딩) */}
          <header className="border-b border-slate-200 pb-6 mb-8">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-snug mb-6">
              {post.title}
            </h1>

            <p className="mb-6 text-sm leading-7 text-slate-600">{post.description}</p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-slate-700">
                  {post.author}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <time dateTime={post.date}>{post.date}</time>
              </div>
            </div>
          </header>

          {/* 포스트 본문 */}
          <div
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <section className="mt-16 border-t border-slate-200 pt-8">
            <h2 className="mb-3 text-sm font-bold text-slate-900">인사이트 글</h2>
            <ul className="divide-y divide-slate-100">
              {posts.map((blogPost) => (
                <li key={blogPost.slug}>
                  <Link
                    href={`/blog/${blogPost.slug}`}
                    className="block py-3 text-sm text-slate-600 transition-colors hover:text-[#224248]"
                  >
                    {blogPost.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
