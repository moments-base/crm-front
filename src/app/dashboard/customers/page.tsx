"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { useCustomerKanban } from "./_hook";
import { CustomerCard } from "./_components/CustomerCard";
import { LoyalRecommendationModal, CompanyDetailDrawer } from "../_component";

function CustomerKanbanContent() {
  const {
    customerStages,
    organizations,
    deals,
    contacts,
    activities,
    purchases,
    filteredCustomers,
    dragOverStageId,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    moveCustomerStage,
    promoteToLoyal,
    loyalRecommendationOrg,
    setLoyalRecommendationOrg,
    selectedOrgId,
    setSelectedOrgId,
    selectedDealId,
    setSelectedDealId,
  } = useCustomerKanban();

  const totalCustomerRevenue = filteredCustomers.reduce(
    (sum, o) => sum + (o.totalRevenue || 0),
    0
  );

  return (
    <div className="space-y-8 animate-fadeIn pb-16 bg-white">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7 rounded-2xl bg-white border border-neutral-200">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 text-neutral-900 flex items-center justify-center shrink-0">
            <HeartHandshake className="w-4 h-4 text-neutral-600" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
                고객 생애주기 관리 퍼널
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-normal bg-white border border-neutral-200 text-neutral-600">
                영업 퍼널 연계
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-1 font-normal">
              영업 칸반에서 &lsquo;첫 구매&rsquo; 완료된 고객사는 자동으로 &lsquo;신규 고객&rsquo; 단계에 등록됩니다.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <div className="text-right">
            <span className="text-neutral-400 block text-[11px] font-normal">고객사 누적 총 매출</span>
            <span className="font-medium text-neutral-900 text-sm">
              {formatCurrencyKR(totalCustomerRevenue)}
            </span>
          </div>
          <Link
            href="/dashboard/sales"
            className="px-3.5 py-2 text-xs font-normal text-neutral-900 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors inline-block"
          >
            영업 퍼널로 전환
          </Link>
        </div>
      </div>

      {/* Horizontal Board */}
      <div className="overflow-x-auto pb-4 pt-1 no-scrollbar">
        <div className="flex gap-5 min-w-[1050px] w-full">
          {customerStages.map((stage) => {
            const stageCustomers = filteredCustomers.filter(
              (o) => o.customerStage === stage.id
            );
            const stageRevenue = stageCustomers.reduce(
              (sum, o) => sum + (o.totalRevenue || 0),
              0
            );
            const isTarget = dragOverStageId === stage.id;

            return (
              <div
                key={stage.id}
                onDragOver={(e) => handleDragOver(e, stage.id)}
                onDragLeave={(e) => handleDragLeave(e, stage.id)}
                onDrop={(e) => handleDrop(e, stage.id)}
                className={`flex-1 min-w-[260px] rounded-2xl flex flex-col transition-all duration-150 bg-white border border-neutral-200 shadow-2xs ${
                  isTarget ? "ring-1 ring-neutral-900" : ""
                }`}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-neutral-100 bg-white rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: stage.color || "#000000" }}
                      />
                      <span className="font-medium text-xs text-neutral-900">
                        {stage.name}
                      </span>
                      <span className="text-xs font-normal text-neutral-400">
                        {stageCustomers.length}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-neutral-400 font-normal">누적 매출</span>
                    <span className="font-medium text-neutral-800">
                      {formatCurrencyKR(stageRevenue)}
                    </span>
                  </div>
                </div>

                {/* Dropzone */}
                <div className="p-3 flex-1 flex flex-col space-y-3 min-h-[520px] bg-white rounded-b-2xl">
                  {stageCustomers.length === 0 ? (
                    <div
                      className={`flex-1 min-h-[200px] border border-dashed rounded-xl flex flex-col items-center justify-center text-xs text-neutral-400 font-normal transition-colors bg-white ${
                        isTarget ? "border-neutral-900 text-neutral-900 bg-neutral-50/50" : "border-neutral-200"
                      }`}
                    >
                      <span>고객사를 여기로 드롭</span>
                    </div>
                  ) : (
                    stageCustomers.map((org) => (
                      <CustomerCard
                        key={org.id}
                        org={org}
                        stage={stage}
                        customerStages={customerStages}
                        onMoveStage={moveCustomerStage}
                        onSelectOrg={(orgId) => setSelectedOrgId(orgId)}
                        onRecommendLoyal={(o) => setLoyalRecommendationOrg(o)}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Loyal Recommendation Modal managed by Customer Hook */}
      <LoyalRecommendationModal
        org={loyalRecommendationOrg}
        onClose={() => setLoyalRecommendationOrg(null)}
        onPromote={promoteToLoyal}
      />

      {/* Drawer */}
      <CompanyDetailDrawer
        selectedOrgId={selectedOrgId}
        selectedDealId={selectedDealId}
        onClose={() => {
          setSelectedOrgId(null);
          setSelectedDealId(null);
        }}
        org={selectedOrgId ? organizations.find((o) => o.id === selectedOrgId) : undefined}
        activeDeal={
          selectedDealId
            ? deals.find((d) => d.id === selectedDealId)
            : deals.find((d) => d.organizationId === selectedOrgId && d.status === "open")
        }
        orgContacts={contacts.filter((c) => c.currentOrganizationId === selectedOrgId)}
        orgActivities={activities.filter((a) => a.organizationId === selectedOrgId)}
        orgPurchases={purchases.filter((p) => p.organizationId === selectedOrgId)}
      />
    </div>
  );
}

export default function CustomerKanbanPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-xs">로딩 중...</div>}>
      <CustomerKanbanContent />
    </Suspense>
  );
}
