"use client";

import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, CircleAlert } from "@/components/ui/icons";
import { useGoogleCallback } from "./_hook/useGoogleCallback";
import { HeroDots } from "../../../_components/landing/HeroDots";

function GoogleCallbackHandler() {
  const { status, errorMessage } = useGoogleCallback();

  if (status === "error") {
    return (
      <section className="flex w-full max-w-md flex-col items-center justify-center px-6 py-16 text-center sm:px-10 sm:py-20">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <CircleAlert className="size-6" />
        </span>
        <h1 className="mt-5 text-lg font-bold text-brand-deep">
          로그인을 완료하지 못했어요
        </h1>
        <p className="mt-2 text-xs leading-6 text-brand-teal/60">
          {errorMessage}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-brand-teal px-5 text-xs font-semibold text-white hover:bg-brand-deep"
        >
          로그인 화면으로 돌아가기
        </Link>
      </section>
    );
  }

  if (status === "success") {
    return (
      <section className="flex w-full max-w-md flex-col items-center justify-center px-6 py-16 text-center sm:px-10 sm:py-20">
        <CheckCircle2 className="size-11 text-brand-cyan" />
        <p className="mt-5 text-sm font-semibold text-brand-deep">
          로그인되었습니다. 대시보드로 이동할게요.
        </p>
      </section>
    );
  }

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
