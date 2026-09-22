import {
  LandingHero,
  LandingFeatures,
  LandingCta,
} from "./_components";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-slate-800 selection:bg-primary selection:text-white flex flex-col font-sans">
      <LandingHero />
      <LandingFeatures />
      <LandingCta />
    </div>
  );
}
