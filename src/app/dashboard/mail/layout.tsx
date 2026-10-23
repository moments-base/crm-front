import type { Metadata } from "next";
import { Suspense } from "react";
import MailLayoutContent from "./_components/MailLayoutContent";

export const metadata: Metadata = {
  title: "이메일",
  robots: { index: false, follow: false },
};

export default function MailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="grid min-h-110 place-items-center" />}>
      <MailLayoutContent>{children}</MailLayoutContent>
    </Suspense>
  );
}
