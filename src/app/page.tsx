"use client";

import React from "react";
import { useLandingPage } from "./_hook/useLandingPage";
import {
  SiteHeader,
  LandingHero,
  LandingShowcase,
  LandingFeatures,
  LandingMetrics,
  LandingRecentBlog,
  LandingCta,
  LandingFooter,
} from "./_component";

export default function LandingPage() {
  const { recentPosts } = useLandingPage();

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white flex flex-col font-sans">
      <SiteHeader />
      <LandingHero />
      <LandingShowcase />
      <LandingFeatures />
      <LandingMetrics />
      <LandingRecentBlog recentPosts={recentPosts} />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
