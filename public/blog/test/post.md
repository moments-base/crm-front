---
title: "MomentsBase 블로그에 오신 것을 환영합니다"
date: "2026-09-26"
category: "공지사항"
---

# MomentsBase 블로그 테스트 포스트

안녕하세요! **MomentsBase** 블로그 시스템에 오신 것을 환영합니다.
이 페이지는 `public/blog/test/post.md` 파일로부터 자동으로 파싱되어 렌더링된 마크다운 포스트입니다.

---

## 1. 폴더 기반 블로그 구조

이제 블로그 포스트는 다음과 같이 폴더 구조로 관리됩니다.

```
public/
  blog/
    test/
      post.md       <- 블로그 본문 내용 (/blog/test 로 로드)
      cover.png     <- 해당 포스트 전용 이미지/에셋 (필요 시)
```

- **/blog/test** URL로 접속 시 public/blog/test/post.md 파일이 자동으로 로드됩니다.
- 포스트별로 폴더가 분리되어 이미지나 첨부파일을 포스트별로 깔끔하게 정리할 수 있습니다.

---

## 2. 마크다운 스타일 지원

블로그 포스트는 표준 마크다운 문법을 완벽히 지원하며, 다음과 같은 요소들이 깔끔하게 렌더링됩니다.

- **볼드체 텍스트** 및 *이탤릭체 텍스트*
- 글머리 기호 목록 및 번호 매기기 목록
- 인용문 (Blockquote)
- 코드 블록 (Code block) 및 인라인 코드
- 표 (Table) 및 링크

### 2.1 인용문 예시

> "고객을 자동으로 기억하고 다음 할 일을 알려주는 스마트 세일즈 및 고객 관리 솔루션, MomentsBase와 함께 비즈니스를 성장시키세요."

### 2.2 코드 블록 예시

```typescript
// 블로그 포스트 불러오기 예시
import { getBlogPost } from "@/lib/blog";

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  return <div>{post.title}</div>;
}
```

### 2.3 표 (Table) 예시

| 기능 | 경로 | 지원 여부 |
| :--- | :--- | :---: |
| 폴더 기반 마크다운 | public/blog/[slug]/post.md | 지원 |
| 단일 파일 마크다운 | public/blog/[slug].md | 지원 |
| HTML 호환 | public/blog/[slug]/post.html | 지원 |

---

## 3. 새 포스트 작성 방법

1. public/blog/ 아래에 원하는 이름의 폴더를 생성합니다. (예: public/blog/feature-update/)
2. 해당 폴더 안에 post.md 파일을 생성하고 내용을 작성합니다.
3. 브라우저에서 /blog/feature-update 주소로 접속하면 바로 글을 확인할 수 있습니다!

---

## 4. 개행(줄바꿈) 테스트

이 문장은 첫 번째 줄입니다.
이 문장은 바로 다음 줄(엔터 1번 개행)입니다.

이 문장은 빈 줄을 두 번 엔터 쳐서 새로운 문단으로 나뉜 문장입니다.

HTML 태그를 사용한 줄바꿈:<br />
여기는 `<br />` 바로 다음 줄입니다.