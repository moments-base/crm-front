"use client";

import React from "react";
import { CRMProvider } from "@/context/CRMContext";
import {
  Sidebar,
  TopNav,
  UndoToast,
  CustomerCreateModal,
  CustomerEditModal,
} from "./_component";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CRMProvider>
      <div className="min-h-screen flex bg-white text-black">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          <TopNav />
          <main className="flex-1 w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-8 lg:py-10 bg-white">
            {children}
          </main>
        </div>

        {/* Modals & Toasts */}
        <CustomerCreateModal />
        <CustomerEditModal />
        <UndoToast />
      </div>
    </CRMProvider>
  );
}
