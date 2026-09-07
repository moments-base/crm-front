# B2B CRM Frontend (mvp-front-ui)

Next.js 16 (React 19, TailwindCSS, TypeScript) 기반의 B2B CRM 프론트엔드 애플리케이션입니다.

## 1. 기술 스택
- Framework: Next.js 16 (App Router, Turbopack)
- Library: React 19, Lucide React, Recharts
- Styling: TailwindCSS
- Language: TypeScript

## 2. 실행 방법
```bash
npm install
npm run dev
```
- Web Application: `http://localhost:3000`

## 3. 백엔드 연동
- 백엔드 REST API: `http://localhost:8080`
- 백엔드가 오프라인일 때도 내장 목 데이터를 통해 정상 작동합니다 (Graceful Offline Fallback).
