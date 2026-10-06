"use client";

import { Suspense } from "react";
import { useGoogleCallback } from "./_hook/useGoogleCallback";
import { HeroDots } from "../../../_components/landing/HeroDots";

function GoogleCallbackHandler() {
  useGoogleCallback();
  return <GoogleCallbackLoading />;
}

export default function GoogleCallbackPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center px-5 py-12">
      <Suspense fallback={<GoogleCallbackLoading />}>
        <GoogleCallbackHandler />
      </Suspense>
    </main>
  );
}

function GoogleCallbackLoading() {
  return (
    <section className="flex w-full max-w-md flex-col items-center justify-center px-6 py-16 sm:px-10 sm:py-20">
      <HeroDots animated />
      <p className="mt-6 text-sm font-semibold text-brand-deep">
        로그인을 안전하게 처리하고 있어요.
      </p>
      <span className="sr-only">Google 로그인을 처리하는 중입니다.</span>
    </section>
  );
}
