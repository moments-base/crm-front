import { Check, X, HelpCircle } from "lucide-react";

export function LandingComparison() {
  return (
    <section className="py-24 px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent/5 blur-[120px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            기록은 많아도, 왜 우리는 <br className="hidden sm:inline" />
            <span className="text-primary">고객을 온전히 이해하기 어려울까요?</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            흩어진 기록과 복잡한 도구만으로는 고객의 맥락을 보기 어렵습니다. 고객의 목소리를 하나의 흐름으로 연결해야 합니다.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Memory & Simple Notes */}
          <div className="p-7 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">사람의 기억 & 단순 메모</h3>
                  <p className="text-xs text-slate-500">기존 수기 방식</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>고객이 늘어날수록 중요한 목소리와 관계의 맥락이 누락</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>단순 텍스트 나열에 그쳐 "다음에 무엇을 해야 하는지" 가이드 부재</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>고객이 원하는 가치와 우리의 제안이 어긋나는 지점 확인 불가</span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-200/60 text-slate-600 text-xs font-medium text-center">
              ⚠️ 기록은 쌓이지만 고객에 대한 이해는 이어지지 않음
            </div>
          </div>

          {/* Card 2: Heavy Enterprise Tools */}
          <div className="p-7 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">복잡하고 무거운 도구</h3>
                  <p className="text-xs text-slate-500">기존의 복잡한 고객 관리 시스템</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>너무 많은 필수 입력값과 복잡한 화면으로 입력 피로도 극심</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>높은 월 구독료와 복잡한 온보딩/학습 비용 발생</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>실제 실무에서 쓰지 않는 불필요한 기능 과다</span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-200/60 text-slate-600 text-xs font-medium text-center">
              ⚠️ 도입 후 방치되거나 사용 포기율 높음
            </div>
          </div>

          {/* Card 3: Moments Base (Highlighted) */}
          <div className="p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-primary/5 via-white to-primary/5 border-2 border-primary shadow-xl shadow-primary/10 space-y-6 flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold shadow-sm flex items-center gap-1">
              <span>추천 솔루션</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-extrabold text-primary text-base">Moments Base</h3>
                  <p className="text-xs text-sub font-semibold">고객과 비즈니스를 이해하는 스마트 솔루션</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-800 font-medium">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>간단한 입력으로 <strong>고객의 기록과 맥락을 핵심 요약</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>고객별 <strong>Next Action(다음 해야 할 행동)</strong> 즉각 제시</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>퍼널별 <strong>고객 흐름을 통해 관계의 병목과 개선점 확인</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>설치나 교육 없이 <strong>브라우저에서 바로 시작하는 경량 UI</strong></span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-primary/10 text-primary text-xs font-bold text-center">
              우리가 제공하는 가치와 고객이 원하는 가치의 방향을 일치
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
