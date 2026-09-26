import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SiteFooter, SiteHeader } from "./_components";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";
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
    default: "MomentsBase - 고객을 기억하고 소통하는 스마트 비즈니스 솔루션",
    template: "%s | MomentsBase",
  },
  description:
    "고객을 자동으로 기억하고 다음 할 일을 알려주는 스마트 세일즈 및 고객 관리 솔루션",
  keywords: [
    "고객 관리",
    "영업 파이프라인",
    "고객 퍼널",
    "세일즈 관리",
    "영업 기회",
    "고객 생애주기",
    "MomentsBase",
    "파이프라인 관리",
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
    canonical: siteUrl,
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "MomentsBase",
    title: "MomentsBase - 고객을 기억하고 소통하는 스마트 비즈니스 솔루션",
    description:
      "고객을 자동으로 기억하고 다음 할 일을 알려주는 스마트 세일즈 및 고객 관리 솔루션",
    images: [
      {
        url: "/service.png",
        width: 1200,
        height: 630,
        alt: "MomentsBase - 고객을 기억하고 소통하는 스마트 비즈니스 솔루션",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MomentsBase - 고객을 기억하고 소통하는 스마트 비즈니스 솔루션",
    description:
      "고객을 자동으로 기억하고 다음 할 일을 알려주는 스마트 세일즈 및 고객 관리 솔루션",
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
