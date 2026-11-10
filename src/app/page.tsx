import type { Metadata } from "next";
import { serviceFaqs, siteDescription, siteTitle, siteUrl } from "@/lib/site";
import { LandingFaq } from "./_components/landing/LandingFaq";
import { LandingPain } from "./_components/landing/LandingPain";
import { LandingFeatures } from "./_components/landing/LandingFeatures";
import { LandingDemo } from "./_components/landing/LandingDemo";
import { LandingUseCases } from "./_components/landing/LandingUseCases";
import { LandingFinalCta } from "./_components/landing/LandingFinalCta";
import { LandingHero } from "./_components/landing/LandingHero";

const title = siteTitle;
const description = siteDescription;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "문의 관리",
    "Contact API",
    "웹사이트 문의 수집",
    "문의 폼 연동",
    "고객 문의 조회",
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
        alt: "웹사이트 문의 수집과 관리를 위한 MomentsBase",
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
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      url: siteUrl,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#software` },
      mainEntity: serviceFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "MomentsBase",
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      description,
      knowsAbout: [
        "문의 수집",
        "문의 관리",
        "Contact API",
        "웹사이트 문의 폼 연동",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "MomentsBase",
      url: siteUrl,
      inLanguage: "ko-KR",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "MomentsBase",
      url: siteUrl,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Customer Inquiry Management",
      operatingSystem: "Web",
      inLanguage: "ko-KR",
      description,
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      featureList: [
        "문의 키 발급 및 관리",
        "Contact API를 통한 문의 수집",
        "문의 검색과 채널별 필터링",
        "문의 상세 및 고객 정보 조회",
        "문의 수집량과 채널별 사용량 확인",
      ],
    },
  ],
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-slate-800 selection:bg-primary selection:text-white flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingHero />
      <LandingPain />
      <LandingDemo />
      <LandingFeatures />
      <LandingUseCases />
      <LandingFaq />
      <LandingFinalCta />
    </main>
  );
}
