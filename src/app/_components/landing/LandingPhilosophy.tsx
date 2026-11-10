import { Inbox, Search, Sheet } from "@/components/ui/icons";

const painPoints = [
  {
    icon: Search,
    title: "보낸 메일함에서",
    description: "고객 이름과 지난 대화를 매번 다시 검색하고",
  },
  {
    icon: Sheet,
    title: "스프레드시트에",
    description: "영업 상태와 다음 할 일을 따로 기록하고",
  },
  {
    icon: Inbox,
    title: "답장이 왔는지",
    description: "중요한 고객을 놓칠까 계속 메일함을 확인하고",
  },
];

export function LandingPhilosophy() {
  return (
    <section
      id="problem"
      className="border-y border-primary/10 bg-white px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            The problem
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            이메일 영업, 아직도 이렇게 관리하시나요?
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {painPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-background p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold leading-8 text-primary sm:text-xl">
          메일을 보내는 일보다, 보낸 뒤 정리하는 일이 더 번거롭지 않으신가요?
        </p>
      </div>
    </section>
  );
}
