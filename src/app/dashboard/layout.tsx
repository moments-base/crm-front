"use client";

import React from "react";
import Sidebar from "./_components/Sidebar";
import { DashboardProvider } from "./_context/DashboardContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-background text-foreground lg:flex">
        <Sidebar />
        <div className="min-w-0 flex-1 px-5 py-10 lg:px-8">{children}</div>
      </div>
    </DashboardProvider>
  );
}
