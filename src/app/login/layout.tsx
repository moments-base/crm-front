import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "로그인",
  description:
    "momentsBase 계정으로 로그인하여 영업 파이프라인과 고객을 관리하세요.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/login" },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
