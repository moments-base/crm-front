"use client";

import {
  LandingHero,
  LandingFeatures,
  LandingCta,
} from "./_components";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFB] text-slate-800 selection:bg-[#224248] selection:text-white flex flex-col font-sans">
      <LandingHero />
      <LandingFeatures />
      <LandingCta />
    </div>
  );
}
