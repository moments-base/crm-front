"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useGoogleCallback } from "./_hook/useGoogleCallback";
import { GoogleCallbackCard } from "./_component/GoogleCallbackCard";

/**
 * 훅(비즈니스 로직)과 카드(UI 로직)를 결합하는 컨테이너 컴포넌트
 */
function GoogleCallbackContainer() {
  const {
    status,
    errorMessage,
    codeReceived,
    backendEndpoint,
    handleBypassForDev,
  } = useGoogleCallback();

  return (
    <GoogleCallbackCard
      status={status}
      errorMessage={errorMessage}
      codeReceived={codeReceived}
      backendEndpoint={backendEndpoint}
      onBypassForDev={handleBypassForDev}
    />
  );
}

/**
 * Google OAuth Callback 페이지 진입점
 * - Next.js Suspense Boundary 제공
 * - 전체 페이지 레이아웃(헤더/푸터) 구성
 */
export default function GoogleCallbackPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between selection:bg-neutral-900 selection:text-white font-sans">
      <header className="px-6 py-5 max-w-5xl mx-auto w-full">
        <Link
          href="/"
          className="text-xs text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          MomentBase 홈
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="w-full max-w-md bg-white border border-neutral-200/80 rounded-2xl p-10 text-center shadow-sm">
              <div className="w-10 h-10 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-xs text-neutral-500">콜백 파라미터 로딩 중...</p>
            </div>
          }
        >
          <GoogleCallbackContainer />
        </Suspense>
      </main>

      <footer className="py-6 text-center text-xs text-neutral-400">
        &copy; {new Date().getFullYear()} MomentBase
      </footer>
    </div>
  );
}
