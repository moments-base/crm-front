"use client";

import { Gem, Goal, UserSearch } from "lucide-react";

const questions = [
  {
    icon: Gem,
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-accent text-white",
    mainQuestion: "우리는 고객에게 어떤 가치를 제공할 수 있을까?",
    answer:
      "우리가 잘하는 일과 해결할 수 있는 문제를 알아야 고객에게 분명한 가치를 약속할 수 있습니다.",
  },
  {
    icon: UserSearch,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconBg: "bg-sub text-white",
    mainQuestion: "우리가 생각하는 고객이 실제 고객과 같을까?",
    answer:
      "고객의 기록과 행동을 꾸준히 살펴야 상상 속 고객이 아닌 실제 고객의 상황과 필요를 이해할 수 있습니다.",
  },
  {
    icon: Goal,
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    iconBg: "bg-primary text-white",
    mainQuestion: "우리와 고객은 같은 방향을 보고 있을까?",
    answer:
      "우리의 강점과 고객의 필요가 만나는 지점을 발견할 때 제품과 비즈니스의 다음 방향이 선명해집니다.",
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
            나의 비즈니스를 알고, 고객을 이해할 때<br className="hidden sm:inline" />
            <span className="text-primary">우리가 나아갈 방향이 선명해집니다.</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            우리는 무엇을 제공할 수 있고, 고객은 무엇을 원하고 있는가? <br className="hidden sm:inline" />
            좋은 비즈니스는 <strong>'두 가치가 만나는 지점'</strong>에서 시작됩니다.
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
