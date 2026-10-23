import {
  ArrowRight,
  Check,
  Mail,
  MessageSquareReply,
  Rows3,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Mail,
    title: "Gmail로 이메일 발송",
    description: "평소 사용하는 Gmail 계정으로 영업 이메일을 보냅니다.",
    visual: (
      <div className="space-y-2">
        <div className="h-2.5 w-20 rounded-full bg-slate-200" />
        <div className="h-2.5 w-full rounded-full bg-slate-100" />
        <div className="h-2.5 w-4/5 rounded-full bg-slate-100" />
        <div className="flex justify-end pt-2">
          <span className="rounded-lg bg-primary px-3 py-1.5 text-[10px] font-bold text-white">
            보내기
          </span>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    icon: MessageSquareReply,
    title: "답장 확인",
    description: "발송한 메일에 대한 답장을 확인하고 대화를 이어갑니다.",
    visual: (
      <div className="space-y-2">
        <div className="mr-6 rounded-lg bg-slate-100 p-2 text-[10px] text-slate-500">
          제안서 확인했습니다.
        </div>
        <div className="ml-6 rounded-lg bg-accent/15 p-2 text-[10px] font-semibold text-primary">
          답장 내용을 확인했어요.
        </div>
      </div>
    ),
  },
  {
    number: "03",
    icon: Rows3,
    title: "영업 단계 관리",
    description: "고객별 진행 상태를 기록하고 다음 영업 행동을 준비합니다.",
    visual: (
      <div className="space-y-2">
        {["답장 도착", "미팅 예정", "제안 검토"].map((label, index) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-[10px] font-semibold text-slate-600"
          >
            <Check
              className={`h-3 w-3 ${index === 0 ? "text-highlight" : "text-accent"}`}
            />
            {label}
          </div>
        ))}
      </div>
    ),
  },
];

export function LandingFeatures() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            How it works
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            보내고, 확인하고, 관리하세요.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            익숙한 Gmail은 그대로 사용하고, 이메일 이후의 영업 흐름을
            MomentsBase에서 이어가세요.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="relative rounded-2xl border border-primary/10 bg-white p-6 shadow-sm shadow-primary/5 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-accent">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
                <div className="mt-6 min-h-32 rounded-xl border border-slate-100 bg-background p-4">
                  {step.visual}
                </div>
                {index < steps.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-white text-primary shadow-sm lg:flex">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-center text-[11px] font-medium text-slate-400">
          위 화면은 기능 흐름을 설명하기 위한 데모입니다.
        </p>
      </div>
    </section>
  );
}
