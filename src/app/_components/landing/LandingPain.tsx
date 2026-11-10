import { Files, Search, ChartNoAxesCombined } from "@/components/ui/icons";

const pains = [
  { icon: Files, title: "여러 곳에 쌓이는 문의", text: "웹사이트와 외부 폼의 문의를 각각 확인하고 있나요?" },
  { icon: Search, title: "다시 찾기 어려운 고객 정보", text: "문의 내용과 고객 이름, 이메일을 따로 찾아야 하나요?" },
  { icon: ChartNoAxesCombined, title: "따로 세어 보는 유입 현황", text: "어떤 채널에서 얼마나 문의가 들어왔는지 직접 정리하고 있나요?" },
];

export function LandingPain() {
  return (
    <section className="border-y border-brand-teal/10 bg-brand-deep px-5 py-16 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">흩어진 문의, 연결해서 확인하세요.</h2>
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          {pains.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon className="size-6 text-brand-cyan" />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
