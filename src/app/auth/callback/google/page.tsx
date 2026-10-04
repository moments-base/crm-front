"use client";

import Link from "next/link";
import { Suspense } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import { useGoogleCallback } from "./_hook/useGoogleCallback";

function GoogleCallbackHandler() {
  const { status, errorMessage } = useGoogleCallback();

  return <CallbackCard status={status} errorMessage={errorMessage} />;
}

export default function GoogleCallbackPage() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background font-sans selection:bg-brand-deep selection:text-white">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-brand-amber/8 blur-3xl" />

      <main className="relative flex min-h-svh items-center justify-center px-5 py-12">
        <Suspense fallback={<CallbackCard status="processing" errorMessage="" />}>
          <GoogleCallbackHandler />
        </Suspense>
      </main>
    </div>
  );
}

type CallbackCardProps = {
  status: "processing" | "success" | "error";
  errorMessage: string;
};

function CallbackCard({ status, errorMessage }: CallbackCardProps) {
  const isProcessing = status === "processing";
  const isSuccess = status === "success";

  return (
    <section className="w-full max-w-md overflow-hidden rounded-[28px] border border-brand-teal/15 bg-white shadow-[0_24px_80px_-32px_rgba(34,66,72,0.28)]">
      <div className="border-b border-brand-teal/10 px-6 py-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold tracking-tight text-brand-deep">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-deep text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
          Moments Base
        </Link>
      </div>

      <div className="px-6 py-10 text-center sm:px-10 sm:py-12">
        <span className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${
          isProcessing
            ? "bg-brand-cyan/10 text-brand-cyan"
            : isSuccess
              ? "bg-brand-cyan/12 text-brand-teal"
              : "bg-red-50 text-red-600"
        }`}>
          {isProcessing ? (
            <LoaderCircle className="h-7 w-7 animate-spin" />
          ) : isSuccess ? (
            <CheckCircle2 className="h-7 w-7" />
          ) : (
            <AlertCircle className="h-7 w-7" />
          )}
        </span>

        <p className="mt-5 text-[10px] font-bold tracking-[0.18em] text-brand-cyan">
          GOOGLE SIGN IN
        </p>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-brand-deep sm:text-2xl">
          {isProcessing
            ? "로그인을 안전하게 처리하고 있어요."
            : isSuccess
              ? "로그인이 완료되었습니다."
              : "로그인을 완료하지 못했습니다."}
        </h1>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-brand-teal/70">
          {isProcessing
            ? "Google 계정 정보를 확인하고 있습니다. 잠시만 기다려 주세요."
            : isSuccess
              ? "잠시 후 Moments Base 대시보드로 이동합니다."
              : errorMessage}
        </p>

        {isProcessing && (
          <div className="mx-auto mt-7 h-1.5 w-40 overflow-hidden rounded-full bg-brand-teal/10">
            <span className="block h-full w-1/2 animate-pulse rounded-full bg-brand-cyan" />
          </div>
        )}

        {status === "error" && (
          <div className="mt-7 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-brand-teal/20 bg-white px-4 text-xs font-semibold text-brand-teal transition-colors hover:bg-brand-cyan/5 hover:text-brand-deep"
            >
              홈으로 이동
            </Link>
            <Link
              href="/login"
              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal"
            >
              다시 로그인
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>

      <div className="border-t border-brand-teal/10 bg-brand-cyan/[0.025] px-6 py-4 text-center text-[10px] text-brand-teal/50">
        인증이 완료될 때까지 이 창을 닫지 마세요.
      </div>
    </section>
  );
}
