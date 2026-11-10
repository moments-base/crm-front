import { Check, Mail, MoveRight, UsersRound } from "@/components/ui/icons";

export function LandingComparison() {
  return (
    <section
      id="difference"
      className="border-y border-primary/10 bg-white px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            One connected workflow
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Gmail은 이메일을 관리합니다.
            <br />
            <span className="text-primary">
              MomentsBase는 이메일로 시작된 영업을 관리합니다.
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl items-stretch gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-6 text-xs font-bold text-slate-400">Gmail 단독</p>
            <h3 className="mt-2 text-xl font-extrabold text-slate-900">
              이메일 발송과 답장 확인
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              이메일을 주고받고 대화를 확인하는 익숙한 공간입니다.
            </p>
          </article>

          <div className="flex items-center justify-center py-1 text-accent md:py-0">
            <span className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full border border-accent/20 bg-accent/5 md:rotate-0">
              <MoveRight className="h-4 w-4" />
            </span>
          </div>

          <article className="rounded-2xl border-2 border-primary bg-primary p-7 text-white shadow-xl shadow-primary/15 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent">
              <UsersRound className="h-5 w-5" />
            </span>
            <p className="mt-6 text-xs font-bold text-accent">MomentsBase</p>
            <h3 className="mt-2 text-xl font-extrabold">
              답장 이후의 영업 진행까지
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                Gmail 연동 이메일 발송과 답장 확인
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                고객별 영업 단계와 퍼널 관리
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                메일함과 스프레드시트를 오가는 수고 감소
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
