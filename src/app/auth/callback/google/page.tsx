"use client";

import { Suspense } from "react";
import { useGoogleCallback } from "./_hook/useGoogleCallback";

function GoogleCallbackHandler() {
  useGoogleCallback();
  return null;
}

export default function GoogleCallbackPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between selection:bg-neutral-900 selection:text-white font-sans">
      <Suspense fallback={null}>
        <GoogleCallbackHandler />
      </Suspense>
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-neutral-200/80 rounded-2xl p-10 text-center shadow-sm">
          <div className="w-10 h-10 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs text-neutral-500">
            로그인을 진행하고 있습니다. 잠시만 기다려주세요.
          </p>
        </div>
      </main>
    </div>
  );
}
