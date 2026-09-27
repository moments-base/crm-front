import type { Metadata } from "next";
import { LandingHero } from "./_components/landing/LandingHero";
import { LandingPhilosophy } from "./_components/landing/LandingPhilosophy";
import { LandingManifesto } from "./_components/landing/LandingManifesto";
import { LandingFeatures } from "./_components/landing/LandingFeatures";
import { LandingComparison } from "./_components/landing/LandingComparison";
import { LandingCta } from "./_components/landing/LandingCta";

const title = "고객관리프로그램 Moments Base | 쉽고 간편한 CRM";
const description =
  "고객 기록을 자동으로 요약하고 다음 영업 행동을 추천하는 CRM 프로그램입니다. 복잡한 고객관리 대신 무료 CRM으로 고객과 영업 파이프라인을 간편하게 관리하세요.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "고객관리프로그램",
    "CRM 프로그램",
    "CRM",
    "무료 CRM",
    "영업관리프로그램",
    "고객관리노트",
    "심플 CRM",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "MomentsBase",
    title,
    description,
    images: [
      {
        url: "/service.png",
        width: 1200,
        height: 630,
        alt: "고객을 기억하고 다음 행동을 추천하는 Moments Base CRM 프로그램",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/service.png"],
  },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://momentsbase.com/#organization",
      name: "MomentsBase",
      url: "https://momentsbase.com",
      logo: "https://momentsbase.com/icon.png",
      description:
        "고객을 기억하고 다음 영업 행동을 추천하는 CRM 프로그램을 제공하는 서비스",
      knowsAbout: [
        "CRM",
        "고객관리",
        "고객관계관리",
        "영업 파이프라인",
        "고객 퍼널",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://momentsbase.com/#website",
      name: "MomentsBase",
      url: "https://momentsbase.com",
      inLanguage: "ko-KR",
      publisher: {
        "@id": "https://momentsbase.com/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://momentsbase.com/#software",
      name: "MomentsBase",
      url: "https://momentsbase.com",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "CRM",
      operatingSystem: "Web",
      inLanguage: "ko-KR",
      description,
      provider: {
        "@id": "https://momentsbase.com/#organization",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      featureList: [
        "고객 기록 자동 요약",
        "다음 영업 행동 추천",
        "고객 퍼널 및 영업 파이프라인 관리",
      ],
    },
  ],
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-slate-800 selection:bg-primary selection:text-white flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <LandingHero />
      <LandingPhilosophy />
      <LandingManifesto />
      <LandingFeatures />
      <LandingComparison />
      <LandingCta />
    </div>
  );
}
