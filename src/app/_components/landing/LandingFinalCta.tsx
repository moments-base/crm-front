import Link from "next/link";
import { ArrowRight, Inbox } from "@/components/ui/icons";

export function LandingFinalCta() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-3xl bg-brand-deep px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <Inbox className="mx-auto size-9 text-brand-cyan" />
        <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">첫 문의를 연결해 보세요.</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
          문의 키를 발급하고, 기존 폼을 연결하고, 대시보드에서 확인하세요.
          MomentsBase가 고객 문의를 모아볼 공간이 됩니다.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/key" className="inline-flex items-center gap-2 rounded-xl bg-brand-amber px-6 py-3.5 text-sm font-bold text-brand-deep hover:bg-brand-amber/90">
            문의 키 발급하기 <ArrowRight className="size-4" />
          </Link>
          <Link href="/contact" className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
            도입 문의하기
          </Link>
        </div>
      </div>
    </section>
  );
}
