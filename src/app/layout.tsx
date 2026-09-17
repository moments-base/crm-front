import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LandingFooter, SiteHeader } from "./_components";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com";

export const viewport: Viewport = {
  themeColor: "#224248",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "momentsBase - B2B 세일즈 파이프라인 & 고객 퍼널 시스템",
    template: "%s | momentsBase",
  },
  description:
    "대표와 소규모 영업팀을 위한 직관적인 B2B 영업 파이프라인 및 고객 생애주기 관리 CRM 솔루션",
  keywords: [
    "B2B CRM",
    "영업 파이프라인",
    "고객 퍼널",
    "세일즈 관리",
    "영업 기회",
    "고객 생애주기",
    "momentsBase",
    "파이프라인 관리",
  ],
  authors: [{ name: "momentsBase Team" }],
  creator: "momentsBase",
  publisher: "momentsBase",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "momentsBase",
    title: "momentsBase - B2B 세일즈 파이프라인 & 고객 퍼널 시스템",
    description:
      "대표와 소규모 영업팀을 위한 직관적인 B2B 영업 파이프라인 및 고객 생애주기 관리 CRM 솔루션",
  },
  twitter: {
    card: "summary_large_image",
    title: "momentsBase - B2B 세일즈 파이프라인 & 고객 퍼널 시스템",
    description:
      "대표와 소규모 영업팀을 위한 직관적인 B2B 영업 파이프라인 및 고객 생애주기 관리 CRM 솔루션",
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
          <LandingFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
