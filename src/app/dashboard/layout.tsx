"use client";

import React from "react";
import { CRMProvider } from "@/context/CRMContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNav } from "@/components/layout/TopNav";
import { UndoToast } from "@/components/layout/UndoToast";
import { CompanyDetailDrawer } from "@/components/drawer/CompanyDetailDrawer";
import { StageTransitionModal } from "@/components/modals/StageTransitionModal";
import { NewDealModal } from "@/components/modals/NewDealModal";
import { LoyalRecommendationModal } from "@/components/modals/LoyalRecommendationModal";
import { CSVModal } from "@/components/modals/CSVModal";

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

        {/* Right Content Area with Pure White Canvas */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          <TopNav />
          <main className="flex-1 w-full max-w-[1600px] mx-auto px-8 sm:px-12 lg:px-16 py-10 lg:py-14 bg-white">
            {children}
          </main>
        </div>

        {/* Drawers and Modals */}
        <CompanyDetailDrawer />
        <StageTransitionModal />
        <NewDealModal />
        <LoyalRecommendationModal />
        <CSVModal />
        <UndoToast />
      </div>
    </CRMProvider>
  );
}
