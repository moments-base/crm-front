import {
  BarChart3,
  ClipboardList,
  LucideIcon,
  MessageSquareReply,
  Target,
} from "lucide-react";

interface PainsType {
  icon: LucideIcon;
  title: string;
  describe: string;
}


const pains: PainsType[] = [
  {
    icon: BarChart3,
    title: "성과를 알기 어렵습니다.",
    describe: "여러 번 발송해도 어떤 메일이 효과적인지 비교하기 어렵습니다.",
  },
  {
    icon: ClipboardList,
    title: "답장률을 직접 계산합니다.",
    describe: "보낸 수와 답장 수를 별도 기록해야 합니다.",
  },
  {
    icon: MessageSquareReply,
    title: "영업 기회를 놓칩니다.",
    describe: "누가 답장했는지와 누구를 다시 확인해야 하는지 정리하기 어렵습니다.",
  },
  {
    icon: Target,
    title: "다음 발송도 감에 의존합니다.",
    describe: "이전 성과를 비교하지 못하면 같은 방식의 발송을 반복합니다.",
  },
];

export function LandingPain() {
  return (
    <section id="plan" className="border-y border-primary/10 bg-white px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-accent">
            The problem
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            메일은 보냈는데, 효과가 있었을까요?
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {pains.map(({ icon: PainIcon, title, describe }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-background p-6"
            >
              <PainIcon className="size-6 text-primary" />

              <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {describe}
              </p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold leading-8 text-primary">
          이제 메일을 보내는 것에서 끝내지 마세요. 고객의 반응을 확인하고 다음
          영업에 활용하세요.
        </p>
      </div>
    </section>
  );
}
