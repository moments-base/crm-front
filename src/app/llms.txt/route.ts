import { getAllBlogPosts } from "@/app/blog/_lib/blog";
import { siteDescription, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const posts = await getAllBlogPosts();
  const postLinks = posts
    .map(
      (post) =>
        `- [${post.seoTitle}](${siteUrl}/blog/${post.slug}): ${post.seoDescription}`,
    )
    .join("\n");

  const content = `# MomentsBase

> 웹사이트와 외부 채널의 고객 문의를 한곳에 수집하고, 검색·관리하며, AI 모비로 문의 현황을 확인하는 서비스입니다.

${siteDescription}

주요 사실:
- 문의 키를 발급해 기존 문의 폼과 Contact API를 연결합니다.
- 문의 내용, 고객 정보, 유입 채널과 접수 일시를 함께 조회합니다.
- AI 모비에게 최근 문의 요약과 아직 처리하지 않은 문의를 질문할 수 있습니다.
- AI 토큰 한도는 매주 월요일 00:00에 갱신됩니다.

## 제품 및 요금제

- [MomentsBase 홈](${siteUrl}/): 제품 개요, 핵심 기능, AI 모비와 요금제 안내
- [Free 요금제](${siteUrl}/#pricing): 무료, 문의 20개 저장, 주간 AI 1,000토큰
- [Basic 요금제](${siteUrl}/#pricing): 월 14,900원, 문의 500개 저장, 주간 AI 50,000토큰
- [Premium 요금제](${siteUrl}/#pricing): 월 39,900원, 문의 무제한 저장, 주간 AI 100,000토큰
- [서비스 문의](${siteUrl}/contact): 서비스 이용, 연동, 요금제 문의

## 고객관리 인사이트

- [인사이트 목록](${siteUrl}/blog): 고객 문의 관리, CRM, 마케팅과 비즈니스 실무 콘텐츠
${postLinks || "- 아직 발행된 인사이트가 없습니다."}

## 정책 및 피드

- [개인정보 처리방침](${siteUrl}/documents/privacy)
- [서비스 이용약관](${siteUrl}/documents/terms)
- [RSS 피드](${siteUrl}/rss.xml)
- [사이트맵](${siteUrl}/sitemap.xml)
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
