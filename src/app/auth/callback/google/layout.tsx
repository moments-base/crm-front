import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Google 로그인 처리",
  robots: { index: false, follow: false },
  alternates: { canonical: "/auth/callback/google" },
};

export default function GoogleCallbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
