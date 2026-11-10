import { Globe, Code2, Rocket } from "@/components/ui/icons";

const useCases = [
  { icon: Globe, title: "자체 웹사이트를 운영하는 팀", text: "서비스 소개 페이지의 상담·도입 문의를 기존 폼과 연결해 모아보세요." },
  { icon: Code2, title: "문의 폼을 만드는 개발자", text: "Contact API와 요청 예시를 활용해 문의 저장과 조회 흐름을 연결하세요." },
  { icon: Rocket, title: "여러 유입 경로를 확인하는 팀", text: "각 연동에서 채널 정보를 보내고, 채널별 문의 내역과 수집 현황을 확인하세요." },
];

export function LandingUseCases() {
  return (
    <section className="border-y border-brand-teal/10 bg-white px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-extrabold tracking-[0.2em] text-brand-cyan">USE CASES</p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">고객 문의를 받는 팀을 위해.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {useCases.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl bg-background p-6 sm:p-7">
              <Icon className="size-6 text-brand-cyan" />
              <h3 className="mt-5 text-lg font-bold text-brand-deep">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-teal">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
