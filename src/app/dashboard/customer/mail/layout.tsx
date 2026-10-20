import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gmail 연동",
  robots: { index: false, follow: false },
};

export default function GmailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
