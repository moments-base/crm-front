import Link from "next/link";
import { ArrowRight, Code2, Inbox, Search } from "lucide-react";

const inquiries = [
  { name: "김모먼트", channel: "WEBSITE", subject: "서비스 도입 상담", company: "모먼트 스튜디오" },
  { name: "이베이스", channel: "FORM", subject: "프로젝트 견적 문의", company: "베이스랩" },
  { name: "박고객", channel: "WEBSITE", subject: "이용 방법 문의", company: "오브젝트팀" },
];

export function LandingHero() {
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-24 top-0 size-96 rounded-full bg-brand-cyan/10 blur-[100px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-white px-3.5 py-2 text-xs font-bold text-brand-teal">
            <span className="size-2 rounded-full bg-brand-amber" /> 문의 수집부터 조회까지, Contact API
          </p>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.2] tracking-tight text-brand-deep sm:text-5xl">
            고객의 문의가<br />모이는 곳,<br />
            <span className="text-brand-cyan">MomentsBase.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-brand-teal sm:text-base">
            웹사이트와 외부 채널의 문의를 하나의 API로 연결하세요.
            문의 내용과 고객 정보를 모으고, 필요한 문의를 찾고, 유입 현황까지 한곳에서 확인합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-brand-deep px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-teal">
              문의 키 발급하기 <ArrowRight className="size-4" />
            </Link>
            <Link href="#how-it-works" className="inline-flex items-center gap-2 rounded-xl border border-brand-teal/20 bg-white px-5 py-3.5 text-sm font-bold text-brand-deep hover:bg-brand-cyan/5">
              연동 흐름 살펴보기
            </Link>
          </div>
          <p className="mt-4 text-xs leading-6 text-brand-teal/65">로그인 후 대시보드에서 시작할 수 있습니다.</p>
        </div>
        <div className="min-w-0 rounded-2xl border border-brand-teal/15 bg-white shadow-2xl shadow-brand-deep/10">
          <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4">
            <span className="flex items-center gap-2 text-sm font-bold text-brand-deep"><Inbox className="size-4 text-brand-cyan" /> 문의 내역</span>
            <span className="rounded-full bg-brand-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-brand-teal">예시 화면</span>
          </div>
          <div className="p-4 sm:p-6">
            <div className="flex items-center gap-2 rounded-lg bg-background px-3 py-3 text-xs text-brand-teal/65">
              <Search className="size-4" /> 내용, 고객명, 이메일로 검색
            </div>
            <div className="mt-4 space-y-2">
              {inquiries.map((item, index) => (
                <div key={item.name} className={`rounded-xl border p-3.5 ${index === 0 ? "border-brand-cyan/30 bg-brand-cyan/5" : "border-brand-teal/10"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-brand-deep">{item.subject}</p>
                    <span className="shrink-0 text-[10px] font-semibold text-brand-teal">{item.channel}</span>
                  </div>
                  <p className="mt-2 text-xs text-brand-teal/70">{item.name} · {item.company}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-brand-deep p-4 text-white">
              <p className="text-[11px] font-semibold text-white/60">문의 상세 · 서비스 도입 상담</p>
              <p className="mt-2 text-xs leading-6">웹사이트 문의 폼을 연결하고 싶습니다.<br />도입 방법을 안내받을 수 있을까요?</p>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-white/70">
                <Code2 className="size-3.5 text-brand-cyan" /> 고객 정보 · 유입 채널 · 접수 일시
              </div>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-brand-teal/55">기능을 설명하기 위한 가상의 문의 데이터입니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
