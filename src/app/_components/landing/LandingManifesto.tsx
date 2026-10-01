"use client";

import Image from "next/image";

export function LandingManifesto() {
  return (
    <section className="relative py-20 sm:py-28 px-6 bg-background border-t border-primary/10 overflow-hidden">
      {/* Background Ambient Glow (Hero와 동일한 톤앤매너) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[320px] bg-accent/10 blur-[120px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[400px] h-[220px] bg-primary/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center relative">
        {/* Left: Wondering Character Illustration */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-44 sm:w-52 md:w-full max-w-[300px] aspect-square flex items-center justify-center">
            <div className="absolute inset-2 bg-gradient-to-tr from-accent/15 to-primary/5 rounded-full blur-xl -z-10" />
            <Image
              src="/charactor/sales-wondering.png"
              alt="고객 관리에 대해 깊이 고민하는 캐릭터"
              width={380}
              height={380}
              className="w-full h-auto object-contain drop-shadow-lg select-none"
            />
          </div>
        </div>

        {/* Right: Headline & Narrative */}
        <div className="md:col-span-7 text-center md:text-left space-y-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.25] break-keep">
            "고객은 말하고 있습니다. <br />
            우리는 그 <span className="text-primary">목소리</span>를 이해하고 있을까요?"
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal break-keep">
            상담 기록과 메모에는 고객의 필요와 망설임, 기대가 담겨 있습니다.<br className="hidden sm:inline" />
            하지만 기록이 흩어지면 그 맥락을 놓치기 쉽습니다.<br className="hidden sm:inline" />
            고객의 목소리를 하나의 흐름으로 이해하기 위해 <strong className="font-semibold text-primary">Moments Base</strong>가 시작되었습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
