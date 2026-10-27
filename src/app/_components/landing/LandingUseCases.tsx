import { BriefcaseBusiness, Rocket, UsersRound } from "lucide-react";

const useCases = [
  {
    icon: BriefcaseBusiness,
    title: "마케팅·디자인 에이전시",
    text: "신규 프로젝트 제안 메일의 성과를 비교합니다.",
  },
  {
    icon: UsersRound,
    title: "B2B 영업 담당자",
    text: "잠재 고객의 답장과 진행 상태를 놓치지 않습니다.",
  },
  {
    icon: Rocket,
    title: "초기 스타트업 대표",
    text: "어떤 아웃바운드 메시지에 반응이 오는지 확인합니다.",
  },
];

export function LandingUseCases() {
  return (
    <section className="border-y border-primary/10 bg-white px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            Use cases
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            영업 메일을 보내는 팀을 위해
          </h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {useCases.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl bg-background p-6 sm:p-7"
            >
              <Icon className="size-6 text-primary" />
              <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
