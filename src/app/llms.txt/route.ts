import { getAllBlogPosts } from "@/app/blog/_lib/blog";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";

export async function GET() {
  const posts = await getAllBlogPosts();
  const postLinks = posts
    .map(
      (post) =>
        `- [${post.seoTitle}](${siteUrl}/blog/${post.slug}): ${post.seoDescription}`,
    )
    .join("\n");

  const content = `# MomentsBase

> 고객 기록을 자동으로 요약하고 다음 영업 행동을 추천하는 웹 기반 CRM 프로그램입니다.

MomentsBase는 고객 정보를 한곳에 정리하고, 고객의 현재 상태와 다음 행동을 파악하며, 고객 퍼널과 영업 파이프라인을 관리할 수 있도록 돕습니다.

## 핵심 기능

- 고객 기록과 미팅 메모를 기반으로 현재 상태 요약
- 고객별 다음 행동(Next Action) 추천
- 잠재 고객부터 충성 고객까지 고객 생애주기 관리
- 고객 퍼널과 영업 파이프라인의 병목 구간 확인

## 공식 페이지

- [MomentsBase 홈](${siteUrl}/): 제품 개요와 핵심 기능
- [블로그](${siteUrl}/blog): CRM, 고객관리, 마케팅과 비즈니스 인사이트
- [개인정보 처리방침](${siteUrl}/privacy)
- [이용약관](${siteUrl}/terms)
- [RSS 피드](${siteUrl}/rss.xml)
- [사이트맵](${siteUrl}/sitemap.xml)

## 블로그 글

${postLinks || "아직 발행된 글이 없습니다."}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
