"use client";

import Link from "next/link";
import { ArrowRight, HeartHandshake } from "@/components/ui/icons";
import { useAuth } from "@/context/AuthContext";

export function LandingCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section
      id="cta"
      className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[130px]" />
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white shadow-2xl shadow-primary/20 sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[48px] border-white/[0.04]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/10 blur-2xl" />

        <div className="relative">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-highlight">
            <HeartHandshake className="h-6 w-6" />
          </span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            Our philosophy
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            모든 비즈니스는 관계에서 시작됩니다.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            첫 이메일부터 첫 답장, 그리고 첫 계약까지.
            <br className="hidden sm:block" />
            고객과 나눈 작은 순간이 하나의 관계가 됩니다.
            <br className="hidden sm:block" />
            MomentsBase는 그 순간을 놓치지 않도록 돕습니다.
          </p>

          <Link
            href={isAuthenticated ? "/dashboard/home" : "/login"}
            className="group mx-auto mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-highlight px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-highlight/90 sm:w-auto"
          >
            지금 무료로 시작하기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
