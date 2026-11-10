import Link from "next/link";
import { ArrowRight, Code2, Inbox, KeyRound } from "@/components/ui/icons";

const steps = [
  { icon: KeyRound, title: "문의 키 발급", description: "대시보드에서 연동 환경을 구분할 이름과 만료일을 정해 문의 키를 만드세요.", detail: "원본 키는 발급 직후 한 번만 표시됩니다." },
  { icon: Code2, title: "문의 폼 연결", description: "기존 폼의 문의 내용과 고객 정보를 서버에서 Contact API로 전달하세요.", detail: "서버 환경 변수에 키를 보관하고 요청에 사용합니다." },
  { icon: Inbox, title: "문의와 사용량 확인", description: "수집된 문의를 검색하고 상세 내용을 확인하세요. 채널별 수집 현황도 함께 살펴볼 수 있습니다.", detail: "문의 조회와 사용량 화면에서 확인할 수 있습니다." },
];

export function LandingFeatures() {
  return (
    <section id="how-it-works" className="scroll-mt-24 px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-extrabold tracking-[0.2em] text-brand-cyan">HOW IT WORKS</p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">기존 문의 폼에, 관리할 공간을 더하세요.</h2>
        <p className="mt-4 text-sm leading-7 text-brand-teal">문의 키 발급부터 첫 문의 확인까지 세 단계로 연결합니다.</p>
        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {steps.map(({ icon: Icon, title, description, detail }, index) => (
            <li key={title} className="rounded-2xl border border-brand-teal/15 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <Icon className="size-6 text-brand-cyan" />
                <span className="text-xs font-bold text-brand-teal/50">STEP 0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-brand-deep">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-teal">{description}</p>
              <p className="mt-6 border-t border-brand-teal/10 pt-4 text-xs leading-6 text-brand-teal/65">{detail}</p>
            </li>
          ))}
        </ol>
        <Link href="/dashboard/integrations" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-teal underline underline-offset-4">
          로그인하고 연동 가이드 보기 <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
