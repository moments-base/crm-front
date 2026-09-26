import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, FileText } from "lucide-react";
import { getAllBlogPosts } from "./_lib/blog";

export const metadata: Metadata = {
  title: "블로그",
  description: "MomentsBase의 최신 소식, 업데이트 및 비즈니스 팁을 확인하세요.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "MomentsBase 블로그",
    description: "고객 이해와 세일즈에 관한 MomentsBase의 인사이트를 확인하세요.",
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MomentsBase 블로그",
    description: "고객 이해와 세일즈에 관한 MomentsBase의 인사이트를 확인하세요.",
  },
};

export default async function BlogListPage() {
  const posts = await getAllBlogPosts();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "MomentsBase 블로그",
    url: `${siteUrl}/blog`,
    description: "고객 이해와 세일즈에 관한 MomentsBase의 인사이트",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.modifiedDate,
      url: `${siteUrl}/blog/${post.slug}`,
    })),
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
              블로그
            </h1>
            <span className="text-xs text-slate-400 font-medium">
              총 {posts.length}개의 글
            </span>
          </div>
          <p className="text-slate-500 text-sm mt-2">
            MomentsBase의 최신 소식과 업데이트를 전해드립니다.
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
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#224248] transition-colors truncate">
                    {post.title}
                  </h2>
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
