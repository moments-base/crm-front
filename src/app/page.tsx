"use client";

import {
  LandingHero,
  LandingShowcase,
  LandingFeatures,
  LandingMetrics,
  LandingCta,
  LandingFooter,
} from "./_components";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFB] text-slate-800 selection:bg-[#224248] selection:text-white flex flex-col font-sans">
      <LandingHero />
      <LandingShowcase />
      <LandingFeatures />
      <LandingMetrics />
      <LandingCta />
    </div>
  );
}
