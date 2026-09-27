import type { Metadata } from "next";
import DashboardShell from "./_components/DashboardShell";

export const metadata: Metadata = {
  title: "대시보드",
  robots: { index: false, follow: false },
  alternates: { canonical: "/dashboard" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}

