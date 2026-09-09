"use client";

import React, { Suspense } from "react";
import { Plus } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { useSalesKanban } from "./_hook";
import { DealCard } from "./_components/DealCard";
import {
  NewDealModal,
  StageTransitionModal,
  UndoToast,
  CompanyDetailDrawer,
} from "../_component";

function SalesKanbanContent() {
  const {
    salesStages,
    deals,
    filteredDeals,
    contacts,
    customers,
    getCustomerById,
    updateCustomer,
    deleteCustomer,
    dragOverStageId,
    totalPipelineAmount,
    totalWeightedAmount,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    requestDealTransition,
    executeDealTransition,
    createDeal,
    updateDeal,
    addActivity,
    getOrgById,
    getContactById,
    isNewDealModalOpen,
    setIsNewDealModalOpen,
    pendingTransition,
    setPendingTransition,
    undoState,
    undoLastTransition,
    clearUndo,
    selectedDealId,
    setSelectedDealId,
    selectedOrgId,
    setSelectedOrgId,
  } = useSalesKanban();

  return (
    <div className="space-y-8 animate-fadeIn pb-16 bg-white">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7 rounded-2xl bg-white border border-neutral-200">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
              영업 파이프라인 칸반
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-normal bg-white border border-neutral-200 text-neutral-600">
              총 {filteredDeals.length}개 딜
            </span>
          </div>
          <p className="text-xs text-neutral-500 mt-1 font-normal">
            카드를 드래그하여 단계를 변경하면 필수 정보 입력 모달과 이력이 자동 기록됩니다.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <div className="text-right">
            <span className="text-neutral-400 block text-[11px] font-normal">총 파이프라인</span>
            <span className="font-medium text-neutral-900 text-sm">
              {formatCurrencyKR(totalPipelineAmount)}
            </span>
          </div>
          <div className="w-px h-7 bg-neutral-200" />
          <div className="text-right">
            <span className="text-neutral-400 block text-[11px] font-normal">가중 예상 매출</span>
            <span className="font-medium text-neutral-900 text-sm">
              {formatCurrencyKR(totalWeightedAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Board */}
      <div className="overflow-x-auto pb-4 pt-1 no-scrollbar">
        <div className="flex gap-5 min-w-[1050px] w-full">
          {salesStages.map((stage) => {
            const stageDeals = filteredDeals.filter((d) => d.stageId === stage.id);
            const stageAmount = stageDeals.reduce(
              (sum, d) => sum + (d.expectedAmount || 0),
              0
            );
            const probPercent = Math.round((stage.defaultProbability || 0) * 100);
            const stageWeighted = stageAmount * (stage.defaultProbability || 0);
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
                        {stageDeals.length}
                      </span>
                    </div>

                    <button
                      onClick={() => setIsNewDealModalOpen(true)}
                      className="p-1 rounded-md text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-neutral-800">
                      {formatCurrencyKR(stageAmount)}
                    </span>
                    <span className="text-[11px] font-normal text-neutral-400">
                      가중 {formatCurrencyKR(stageWeighted)} ({probPercent}%)
                    </span>
                  </div>
                </div>

                {/* Drop Zone */}
                <div className="p-3 flex-1 flex flex-col space-y-3 min-h-[520px] bg-white rounded-b-2xl">
                  {stageDeals.length === 0 ? (
                    <div
                      className={`flex-1 min-h-[200px] border border-dashed rounded-xl flex flex-col items-center justify-center text-xs text-neutral-400 font-normal transition-colors bg-white ${
                        isTarget ? "border-neutral-900 text-neutral-900 bg-neutral-50/50" : "border-neutral-200"
                      }`}
                    >
                      <span>카드를 여기로 드롭</span>
                    </div>
                  ) : (
                    stageDeals.map((deal) => {
                      const customer = deal.customer || getCustomerById(deal.customerId || deal.organizationId);
                      return (
                        <DealCard
                          key={deal.id}
                          deal={deal}
                          stage={stage}
                          customer={customer}
                          org={getOrgById(deal.organizationId)}
                          contact={getContactById(deal.primaryContactId)}
                          salesStages={salesStages}
                          onRequestTransition={requestDealTransition}
                          onSelectDeal={(dealId, orgId) => {
                            setSelectedDealId(dealId);
                            if (orgId) setSelectedOrgId(orgId);
                          }}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Local Modals, Toasts & Drawers Managed by Hook */}
      <NewDealModal
        isOpen={isNewDealModalOpen}
        onClose={() => setIsNewDealModalOpen(false)}
        onSubmit={createDeal}
        salesStages={salesStages}
      />

      <StageTransitionModal
        pendingTransition={pendingTransition}
        onClose={() => setPendingTransition(null)}
        onConfirm={executeDealTransition}
        getOrgById={getOrgById}
        contacts={contacts}
      />

      <UndoToast
        undoState={undoState}
        onUndo={undoLastTransition}
        onDismiss={clearUndo}
        salesStages={salesStages}
      />

      <CompanyDetailDrawer
        selectedOrgId={selectedOrgId}
        selectedDealId={selectedDealId}
        onClose={() => {
          setSelectedOrgId(null);
          setSelectedDealId(null);
        }}
        customer={selectedOrgId ? getCustomerById(selectedOrgId) : undefined}
        org={selectedOrgId ? getOrgById(selectedOrgId) : undefined}
        activeDeal={selectedDealId ? deals.find((d) => d.id === selectedDealId) : undefined}
        salesStages={salesStages}
        onUpdateDeal={updateDeal}
        onUpdateCustomer={updateCustomer}
        onAddActivity={addActivity}
      />
    </div>
  );
}

export default function SalesKanbanPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-xs">로딩 중...</div>}>
      <SalesKanbanContent />
    </Suspense>
  );
}
