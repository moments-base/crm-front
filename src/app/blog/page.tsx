import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, FileText } from "lucide-react";
import { getAllBlogPosts } from "./_lib/blog";

export const metadata: Metadata = {
  title: { absolute: "CRM·고객관리 비즈니스 인사이트 | MomentsBase 블로그" },
  description:
    "CRM, 고객관리, 마케팅과 비즈니스 성장에 필요한 실무 인사이트를 확인하세요. 고객을 더 깊이 이해하고 관계를 관리하는 방법을 소개합니다.",
  keywords: [
    "CRM",
    "고객관리",
    "비즈니스 인사이트",
    "마케팅",
    "영업관리",
    "고객관계관리",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "CRM·고객관리 비즈니스 인사이트 | MomentsBase 블로그",
    description:
      "CRM, 고객관리, 마케팅과 비즈니스 성장에 필요한 실무 인사이트를 확인하세요.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/service.png",
        width: 1200,
        height: 630,
        alt: "CRM과 고객관리 비즈니스 인사이트를 전하는 MomentsBase 블로그",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM·고객관리 비즈니스 인사이트 | MomentsBase 블로그",
    description:
      "CRM, 고객관리, 마케팅과 비즈니스 성장에 필요한 실무 인사이트를 확인하세요.",
    images: ["/service.png"],
  },
};

export default async function BlogListPage() {
  const posts = await getAllBlogPosts();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteUrl}/blog#blog`,
        name: "MomentsBase CRM·고객관리 블로그",
        url: `${siteUrl}/blog`,
        description:
          "CRM, 고객관리, 마케팅과 비즈니스 성장을 위한 실무 인사이트",
        publisher: {
          "@type": "Organization",
          name: "MomentsBase",
          url: siteUrl,
        },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          alternativeHeadline: post.seoTitle,
          description: post.seoDescription,
          keywords: post.keywords.join(", "),
          datePublished: post.date,
          dateModified: post.modifiedDate,
          url: `${siteUrl}/blog/${post.slug}`,
          author: {
            "@type": "Organization",
            name: post.author,
          },
          ...(post.thumbnailUrl
            ? { image: new URL(post.thumbnailUrl, siteUrl).toString() }
            : {}),
        })),
      },
      {
        "@type": "ItemList",
        name: "MomentsBase 블로그 글 목록",
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: post.title,
          url: `${siteUrl}/blog/${post.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "홈",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "블로그",
            item: `${siteUrl}/blog`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* 상단 타이틀 영역 (박스 없는 미니멀 스타일) */}
        <div className="border-b border-slate-200 pb-6 mb-8">
          <div className="flex items-baseline justify-between">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              CRM과 고객관리를 위한 비즈니스 인사이트
            </h1>
            <span className="text-xs text-slate-400 font-medium">
              총 {posts.length}개의 글
            </span>
          </div>
          <p className="max-w-2xl text-slate-500 text-sm leading-6 mt-2 break-keep">
            고객을 더 깊이 이해하는 CRM과 고객관리 방법부터 마케팅, 영업,
            비즈니스 성장에 필요한 실무 인사이트까지 전합니다.
          </p>
        </div>

        {/* 가로형 행(Row) 리스트 (박스 없는 미니멀 구조 + main.png 썸네일) */}
        {posts.length === 0 ? (
          <div className="py-20 text-center text-slate-400 text-sm">
            등록된 포스트가 없습니다.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {posts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group py-5 flex items-center justify-between gap-4 sm:gap-6 transition-colors hover:bg-slate-50/70 -mx-4 px-4 rounded-xl"
              >
                {/* 썸네일 이미지 (main.png) */}
                <div className="w-20 h-16 sm:w-28 sm:h-20 shrink-0 rounded-lg overflow-hidden bg-slate-100 border border-slate-200/60 flex items-center justify-center">
                  {post.thumbnailUrl ? (
                    <Image
                      src={post.thumbnailUrl}
                      alt={post.title}
                      width={224}
                      height={160}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <FileText className="w-6 h-6 text-slate-300" />
                  )}
                </div>

                {/* 중앙: 메타(카테고리/작성자/날짜) + 제목 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <span>{post.author}</span>
                    <span>·</span>
                    <time dateTime={post.date}>{post.date}</time>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#224248] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm leading-5 text-slate-500">
                    {post.description}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5" aria-label="글 주제">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 우측: 읽기 화살표 */}
                <div className="shrink-0 flex items-center gap-1.5 text-slate-400 group-hover:text-[#224248] transition-colors">
                  <span className="text-xs font-semibold hidden sm:inline-block">
                    글 보기
                  </span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
