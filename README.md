# B2B CRM Frontend (mvp-front-ui)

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
