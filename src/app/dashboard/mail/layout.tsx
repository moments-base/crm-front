import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "이메일",
  robots: { index: false, follow: false },
};

export default function MailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
