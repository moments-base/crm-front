import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LandingFooter, SiteHeader } from "./_components";

export const metadata: Metadata = {
  title: "momentsBase - B2B 파이프라인 & 퍼널 분석 시스템",
  description: "대표와 소규모 영업팀을 위한 B2B CRM MVP",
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
