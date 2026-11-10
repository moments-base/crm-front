import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "로그인",
  description:
    "MomentsBase 계정으로 로그인하여 문의 키를 발급하고 고객 문의를 관리하세요.",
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
