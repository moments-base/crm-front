import Link from "next/link";
import { ArrowRight, Check } from "@/components/ui/icons";

const plans = [
  {
    name: "Free",
    description: "가볍게 문의 관리를 시작하는 개인과 팀",
    price: "무료",
    contactLimit: "20개",
    aiLimit: "1,000 토큰",
    action: "무료로 시작하기",
    href: "/login",
  },
  {
    name: "Basic",
    description: "문의가 늘어나는 팀을 위한 기본 플랜",
    price: "14,900원",
    contactLimit: "500개",
    aiLimit: "50,000 토큰",
    action: "Basic 문의하기",
    href: "/contact",
    recommended: true,
  },
  {
    name: "Premium",
    description: "저장 한도 없이 문의를 관리하는 팀",
    price: "39,900원",
    contactLimit: "무제한",
    aiLimit: "100,000 토큰",
    action: "Premium 문의하기",
    href: "/contact",
  },
];

export function LandingPricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-white px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-[0.2em] text-brand-cyan">PRICING</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            필요한 만큼 선택하세요.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-brand-teal">
            모든 플랜의 AI 사용 토큰은 매주 월요일 00:00에 새로 갱신됩니다.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={plan.recommended
                ? "relative flex flex-col rounded-3xl border-2 border-brand-cyan bg-white p-7 shadow-xl shadow-brand-deep/10 sm:p-8"
                : "relative flex flex-col rounded-3xl border border-brand-teal/15 bg-white p-7 sm:p-8"}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-amber px-3 py-1 text-mini font-bold text-brand-deep">
                  추천
                </span>
              )}
              <p className="text-sm font-extrabold text-brand-cyan">{plan.name}</p>
              <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep">
                {plan.price}
                {plan.price !== "무료" && <span className="ml-1 text-xs font-semibold text-brand-teal/55">/월</span>}
              </h3>
              <p className="mt-4 min-h-14 text-sm leading-7 text-brand-teal">{plan.description}</p>

              <ul className="mt-7 space-y-4 border-t border-brand-teal/10 pt-7">
                <li className="flex items-center justify-between gap-4 text-sm">
                  <span className="flex items-center gap-2 text-brand-teal">
                    <Check className="size-4 text-brand-cyan" aria-hidden="true" />
                    문의 저장
                  </span>
                  <strong className="text-brand-deep">{plan.contactLimit}</strong>
                </li>
                <li className="flex items-center justify-between gap-4 text-sm">
                  <span className="flex items-center gap-2 text-brand-teal">
                    <Check className="size-4 text-brand-cyan" aria-hidden="true" />
                    AI 사용량
                  </span>
                  <strong className="text-brand-deep">{plan.aiLimit}</strong>
                </li>
              </ul>

              <Link
                href={plan.href}
                className={plan.recommended
                  ? "mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-teal px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-deep"
                  : "mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-teal/20 px-5 py-3 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-cyan/5"}
              >
                {plan.action}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-brand-teal/60">
          AI 사용량은 플랜별 주간 토큰 한도입니다.
        </p>
      </div>
    </section>
  );
}
