import type { Metadata } from "next";
import { LandingHeroRenewed } from "./_components/landing/LandingHeroRenewed";
import { LandingPain } from "./_components/landing/LandingPain";
import { LandingFeatures } from "./_components/landing/LandingFeatures";
import { LandingDemo } from "./_components/landing/LandingDemo";
import { LandingUseCases } from "./_components/landing/LandingUseCases";
import { LandingPricing } from "./_components/landing/LandingPricing";
import { LandingFinalCta } from "./_components/landing/LandingFinalCta";

const title = "이메일 영업의 답장과 고객 관리를 한곳에서 | MomentsBase";
const description =
  "Gmail과 연결해 영업 이메일 발송, 답장 확인, 고객별 영업 단계와 퍼널을 한곳에서 관리하세요.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "이메일 영업 관리",
    "Gmail CRM",
    "답장 관리",
    "영업 퍼널",
    "소규모 영업팀",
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
        alt: "이메일 이후의 영업 진행을 관리하는 MomentsBase",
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
        "Gmail과 연결해 이메일 이후의 영업 진행을 관리하도록 돕는 서비스",
      knowsAbout: [
        "이메일 영업 관리",
        "답장 관리",
        "영업 파이프라인",
        "Gmail CRM",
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
      applicationSubCategory: "Customer Management",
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
        "Gmail 연동 이메일 발송",
        "영업 이메일 답장 확인",
        "고객별 영업 단계와 퍼널 관리",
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
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingHeroRenewed />
      <LandingPain />
      <LandingDemo />
      <LandingFeatures />
      <LandingUseCases />
      <LandingPricing />
      <LandingFinalCta />
    </div>
  );
}
