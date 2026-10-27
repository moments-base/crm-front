import { BarChart3, Mail, MessageSquareReply } from "lucide-react";

const demos = [
  {
    icon: BarChart3,
    title: "보낸 메일의 반응을 한눈에",
    text: "발송 수, 열람률, 답장률과 기간별 추이를 확인하세요.",
    value: "답장률 18%",
  },
  {
    icon: Mail,
    title: "Gmail 연결 및 일괄 발송",
    text: "기존 Gmail 계정을 연결해 메일을 작성하고 발송합니다.",
    value: "캠페인 3개",
  },
  {
    icon: MessageSquareReply,
    title: "답장 확인과 고객 관리",
    text: "답장 온 메일과 다음 영업 대상을 한곳에서 정리합니다.",
    value: "답장 9건",
  },
];

export function LandingDemo() {
  return (
    <section className="bg-background px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            Product demo
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            메일을 보낸 뒤의 결과까지 확인하세요.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            발송, 반응 확인, 다음 영업을 하나의 흐름으로 이어갑니다.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {demos.map(({ icon: Icon, title, text, value }) => (
            <article
              key={title}
              className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm shadow-primary/5 sm:p-7"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              <div className="mt-6 rounded-xl border border-accent/15 bg-accent/5 p-4">
                <p className="text-[11px] font-semibold text-slate-500">
                  예시 데이터
                </p>
                <p className="mt-1 text-xl font-extrabold text-primary">
                  {value}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">
          표시된 수치는 제품 사용 방식을 설명하기 위한 예시 데이터입니다.
        </p>
      </div>
    </section>
  );
}
