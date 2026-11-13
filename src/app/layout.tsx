import { siteUrl, siteDescription, siteTitle } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SiteFooter, SiteHeader } from "./_components";

const googleAnalyticsId =
  process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || "G-KNKWKC6JL5";

export const viewport: Viewport = {
  themeColor: "#224248",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | MomentsBase",
  },
  description: siteDescription,
  keywords: [
    "고객 문의 관리",
    "문의 수집 API",
    "Contact API",
    "문의 폼 연동",
    "문의 검색",
    "채널별 문의 사용량",
    "AI 문의 요약",
    "AI 고객 문의 분석",
    "문의 관리 AI",
    "MomentsBase",
    "문의 키 관리",
    "고객 이해",
  ],
  authors: [{ name: "MomentsBase Team" }],
  creator: "MomentsBase",
  publisher: "MomentsBase",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/site.webmanifest",
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "MomentsBase",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/service.png",
        width: 1200,
        height: 630,
        alt: "MomentsBase 고객 문의 관리·AI 요약 서비스",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/service.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "iYcab9CU5V36YICWr2lz1qwPm4TrjaRlXHW1pi9JbVQ",
    other: {
      "naver-site-verification": "64ee4c8ecf7934c90e8d08d642e7c5c5e307e39e",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full bg-white antialiased">
      <head>
        <link rel="describedby" href="/llms.txt" type="text/markdown" />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-black selection:bg-black selection:text-white">
        <AuthProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AuthProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${googleAnalyticsId}');
          `}
        </Script>
      </body>
    </html>
  );
}
