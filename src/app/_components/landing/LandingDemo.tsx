import { BarChart3, FileJson, Gauge, KeyRound, MessageCircle, Search } from "@/components/ui/icons";

const features = [
  { icon: Search, title: "필요한 문의를 빠르게 검색", text: "내용, 고객명, 이메일로 찾고 유입 채널별로 필터링하세요.", detail: "문의 검색 · 채널 필터" },
  { icon: FileJson, title: "고객과 문의의 맥락을 함께", text: "문의 내용과 고객 이름, 회사, 이메일, 외부 문의 ID와 접수 일시를 상세 화면에서 확인하세요.", detail: "고객 정보 · 문의 내용 · 접수 일시" },
  { icon: BarChart3, title: "얼마나 들어오는지 한눈에", text: "전체·오늘·이번 달의 문의 건수와 최근 7일 추이, 채널별 사용량을 살펴보세요.", detail: "저장된 문의 기준 집계" },
  { icon: KeyRound, title: "연동 환경별 문의 키 관리", text: "이름과 만료일을 지정해 키를 발급하고, 사용하지 않는 키는 삭제하세요.", detail: "키 발급 · 목록 조회 · 삭제" },
  { icon: MessageCircle, title: "모비에게 문의 현황 질문", text: "최근 문의를 요약하거나 아직 처리하지 않은 문의를 대화하듯 물어보세요.", detail: "문의 요약 · 미처리 문의 확인" },
  { icon: Gauge, title: "AI 사용량과 한도 확인", text: "이번 주에 사용한 AI 토큰과 남은 한도를 사용량 화면에서 확인하세요.", detail: "주간 토큰 사용량 · 매주 월요일 갱신" },
];

export function LandingDemo() {
  return (
    <section id="features" className="scroll-mt-24 bg-white px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-extrabold tracking-[0.2em] text-brand-cyan">FEATURES</p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">문의가 들어온 다음도, 한곳에서.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {features.map(({ icon: Icon, title, text, detail }) => (
            <article key={title} className="rounded-2xl border border-brand-teal/10 bg-background p-6 sm:p-8">
              <Icon className="size-6 text-brand-cyan" />
              <h3 className="mt-5 text-xl font-bold text-brand-deep">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-teal">{text}</p>
              <p className="mt-6 text-xs font-semibold text-brand-teal/65">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
