"use client";

import { Code2, Palette, TrendingUp } from "lucide-react";

const questions = [
  {
    icon: TrendingUp,
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-accent text-white",
    mainQuestion: "어떻게 하면 고객이 우리 제품을 쓰도록 설득할 수 있을까?",
    answer:
      "고객 한 명 한 명을 기억하고 적시에 소통할 때, 비로소 진정성 있는 제안과 전환이 일어납니다.",
  },
  {
    icon: Palette,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconBg: "bg-sub text-white",
    mainQuestion: "어떻게 하면 고객에게 직관적인 UI/UX를 제공할 수 있을까?",
    answer:
      "고객의 행동 흐름과 여정을 온전히 이해할 때, 비로소 불필요함을 덜어낸 직관적인 인터페이스가 완성됩니다.",
  },
  {
    icon: Code2,
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    iconBg: "bg-primary text-white",
    mainQuestion: "어떻게 하면 오류 없는 서비스를 만들 수 있을까?",
    answer:
      "고객의 실제 사용 환경과 맥락을 깊이 이해해야만 진짜 문제를 해결하는 제품을 만들 수 있습니다.",
  },
];

export function LandingPhilosophy() {
  return (
    <section id="philosophy" className="py-24 px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Soft Background Accent */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            우리는 고객을 얼마나 알고 있을까요? <br />
            <span className="text-primary">모든 비즈니스는 고객을 이해하는 것부터 시작됩니다.</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            내가 누구에게 팔고 있고, 누가 나의 제품을 사용하고 있는가? <br className="hidden sm:inline" />
            비즈니스의 모든 고민과 성장의 답은 언제나 <strong>'고객을 깊이 이해하는 일'</strong>에 있습니다.
          </p>
        </div>

        {/* 3 Role Question Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {questions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-7 sm:p-8 rounded-2xl bg-background border border-slate-200/90 shadow-2xs hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all space-y-5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-start">
                    <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug break-keep pt-1">
                    "{item.mainQuestion}"
                  </h3>
                </div>

                <div className="border-t border-slate-200/60 pt-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal break-keep">
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
