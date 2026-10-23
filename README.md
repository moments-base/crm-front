# momentsBase

Next.js 16 (React 19, TailwindCSS, TypeScript) 기반의 B2B CRM 프론트엔드 애플리케이션입니다.

## 1. 기술 스택

- Framework: Next.js 16 (App Router, Turbopack)
- Library: React 19, Lucide React, Recharts
- HTTP Client: Axios
- Styling: TailwindCSS
- Language: TypeScript

## 2. 실행 방법

### 백엔드 (Spring Boot 4 / Java 26)

백엔드 폴더(`d:\code\mvp-back`)에서 아래 명령으로 구동합니다:

```bash
# Windows
.\gradlew.bat bootRun

# macOS / Linux
./gradlew bootRun
```

- REST API Server: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 Console: `http://localhost:8080/h2-console`

### 프론트엔드 (Next.js 16)

```bash
npm install
npm run dev
```

- Web Application: `http://localhost:3000`

## 3. 백엔드 연동 및 Axios 클라이언트

- 통신 라이브러리: **Axios** (`src/lib/axiosClient.ts`, `src/lib/api.ts`)
- 백엔드 주소 환경변수: `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080` (.env.local)
- 주요 연동 엔드포인트:
  - `GET /api/crm/bootstrap`: CRM 전체 부트스트랩 데이터 조회
  - `POST /api/crm/reset`: H2 DB 초기 목데이터셋으로 리셋
  - `GET /api/deals`, `POST /api/deals`, `PATCH /api/deals/{id}`: 딜 목록/생성/수정
  - `POST /api/deals/{id}/transition`: 딜 단계 전환 및 첫 구매 시 고객 자동 승격
  - `PATCH /api/organizations/{id}/stage`: 고객 생애주기 단계 이동
  - `POST /api/activities`: 고객 접촉 활동 기록
- **오프라인 안전성 (Graceful Offline Fallback)**:
  - 백엔드가 오프라인일 때도 내장 목 데이터를 통해 정상 작동하며 상단/사이드바에 연결 상태가 배지로 표시됩니다.
  - '재연결' 버튼 클릭 시 실시간으로 백엔드 복구를 감지하고 데이터를 동기화합니다.

## 4. 블로그 글 작성 및 SEO 기준

블로그 글은 `public/blog/{slug}/post.md`에 작성합니다. 화면에 표시되는 제목·설명과 검색엔진용 문구를 분리하기 위해 아래 frontmatter 형식을 사용합니다.

```yaml
---
title: "화면과 블로그 목록에 표시할 제목"
date: "YYYY-MM-DD"
modifiedDate: "YYYY-MM-DD"
description: "블로그 목록에 표시할 설명"
seoTitle: "검색 결과와 공유 카드에 사용할 제목"
seoDescription: "검색 결과와 공유 카드에 사용할 150자 안팎의 설명"
keywords:
  - 대표 키워드
  - 보조 키워드
author: "MomentsBase 팀"
tags:
  - 화면 분류용 태그
---
```

- `seoTitle`은 대표 키워드를 자연스럽게 포함하고 실제 본문 주제와 일치시킵니다.
- `seoDescription`은 핵심 내용과 검색 의도를 명확하게 설명합니다.
- `modifiedDate`는 글 내용을 실제로 수정한 날에만 갱신합니다.
- `keywords`는 SEO용, `tags`는 화면 분류용으로 구분합니다.
- SEO 필드를 생략하면 각각 `title`, `description`, `tags`가 자동으로 사용됩니다.
- 본문과 관련 없는 키워드를 검색량만 보고 추가하지 않습니다.
- 대표 키워드 하나와 밀접한 보조 키워드 2~4개를 권장합니다.
