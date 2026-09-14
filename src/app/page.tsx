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
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white flex flex-col font-sans">
      <LandingHero />
      <LandingShowcase />
      <LandingFeatures />
      <LandingMetrics />
      <LandingCta />
    </div>
  );
}
