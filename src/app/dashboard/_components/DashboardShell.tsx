"use client";

import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import { DashboardProvider } from "../_context/DashboardContext";

export default function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-background text-foreground lg:flex">
        <Sidebar />
        <div className="min-w-0 flex-1 bg-white px-4 py-5 sm:px-6 sm:py-8 lg:min-h-[calc(100vh-1rem)] lg:rounded-l-[28px] lg:border lg:border-brand-teal/10 lg:px-8 lg:py-9 xl:px-10">
          <div className="mx-auto w-full max-w-330">{children}</div>
        </div>
      </div>
    </DashboardProvider>
  );
}
