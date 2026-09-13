"use client";

import React from "react";
import {
  SiteHeader,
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
      <SiteHeader />
      <LandingHero />
      <LandingShowcase />
      <LandingFeatures />
      <LandingMetrics />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
