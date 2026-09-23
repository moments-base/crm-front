import { LandingHero } from "./_components/landing/LandingHero";
import { LandingPhilosophy } from "./_components/landing/LandingPhilosophy";
import { LandingManifesto } from "./_components/landing/LandingManifesto";
import { LandingFeatures } from "./_components/landing/LandingFeatures";
import { LandingComparison } from "./_components/landing/LandingComparison";
import { LandingCta } from "./_components/landing/LandingCta";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-slate-800 selection:bg-primary selection:text-white flex flex-col font-sans">
      <LandingHero />
      <LandingPhilosophy />
      <LandingManifesto />
      <LandingFeatures />
      <LandingComparison />
      <LandingCta />
    </div>
  );
}
