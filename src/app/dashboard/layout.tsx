import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "./_components/DashboardShell";

export const metadata: Metadata = {
  title: "API 키 관리",
  description: "MomentsBase API 키를 발급하고 관리합니다.",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
