import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";

export function LandingFinalCta() {
  return (
    <section className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-primary px-6 py-14 text-center text-white shadow-2xl shadow-primary/20 sm:px-12 sm:py-20">
        <BarChart3 className="mx-auto size-10 text-accent" />
        <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
          이제 보낸 메일의 성과를 확인하세요.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
          메일 발송부터 고객 반응 확인까지, MomentsBase에서 시작하세요.
        </p>
        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-highlight px-7 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-highlight/90"
        >
          문의하기 <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
