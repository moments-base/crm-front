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
      <div className="min-h-screen bg-neutral-50 lg:flex">
        <Sidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </DashboardProvider>
  );
}
