"use client";

import React, { useState } from "react";
import { Organization, PipelineStage, CustomerStage } from "@/types/crm";
import { useCRM } from "@/context/CRMContext";
import { formatCurrencyKR, getDaysSince, checkLoyalEligibility } from "@/lib/analytics";
import {
  Calendar,
  MoreVertical,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface CustomerCardProps {
  org: Organization;
  stage: PipelineStage;
}

export function CustomerCard({ org, stage }: CustomerCardProps) {
  const {
    moveCustomerStage,
    setSelectedOrgId,
    customerStages,
    setLoyalRecommendationOrg,
  } = useCRM();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const getHealthBadge = (status?: string) => {
    switch (status) {
      case "normal":
        return { label: "정상", dotColor: "bg-emerald-500" };
      case "attention":
        return { label: "관심 필요", dotColor: "bg-amber-500" };
      case "risk":
        return { label: "위험", dotColor: "bg-rose-500" };
      case "churned":
        return { label: "이탈", dotColor: "bg-neutral-400" };
      default:
        return { label: "정상", dotColor: "bg-emerald-500" };
    }
  };

  const health = getHealthBadge(org.healthStatus);

  const lastContactDate = org.lastOutboundAt || org.lastInboundAt || org.lastMeetingAt;
  const lastContactDays = lastContactDate ? getDaysSince(lastContactDate) : undefined;
  const noContactAlert = lastContactDays !== undefined && lastContactDays >= 30;

  let renewalText = "갱신일 미정";
  let isRenewalUrgent = false;
  if (org.renewalExpectedAt) {
    const diffDays = Math.ceil(
      (new Date(org.renewalExpectedAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays < 0) {
      renewalText = `만료 ${Math.abs(diffDays)}일 경과`;
      isRenewalUrgent = true;
    } else if (diffDays === 0) {
      renewalText = "오늘 갱신일";
      isRenewalUrgent = true;
    } else {
      renewalText = `갱신 D-${diffDays}`;
      isRenewalUrgent = diffDays <= 30;
    }
  }

  const isLoyalEligible = checkLoyalEligibility(org);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", org.id);
    e.dataTransfer.effectAllowed = "move";
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const openDrawer = () => {
    setSelectedOrgId(org.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={openDrawer}
      className={`group relative p-4 rounded-xl bg-white border transition-all duration-150 cursor-grab active:cursor-grabbing select-none ${
        isDragging
          ? "opacity-40 scale-95 border-dashed border-neutral-400"
          : "border-neutral-200 hover:border-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      }`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-medium text-neutral-900 truncate">
            {org.name}
          </h4>
          <p className="text-[11px] text-neutral-400 truncate mt-0.5 font-normal">
            {org.industry || "B2B 고객사"} · {org.ownerName}
          </p>
        </div>

        {/* Minimal Health Tag with Dot */}
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-normal border border-neutral-200 text-neutral-600 bg-white">
          <span className={`w-1.5 h-1.5 rounded-full ${health.dotColor}`} />
          <span>{health.label}</span>
        </span>

        {/* Quick Menu */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <MoreVertical className="w-3.5 h-3.5" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-6 w-44 bg-white rounded-xl shadow-lg border border-neutral-200 py-1 z-40 text-xs animate-fadeIn">
              <div className="px-3 py-1 text-[10px] font-normal text-neutral-400 uppercase tracking-wider border-b border-neutral-100 mb-1">
                고객 단계 변경
              </div>
              {customerStages.map((s) => (
                <button
                  key={s.id}
                  disabled={s.id === org.customerStage}
                  onClick={() => {
                    setMenuOpen(false);
                    moveCustomerStage(org.id, s.id as CustomerStage);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs font-normal ${
                    s.id === org.customerStage
                      ? "text-neutral-300 cursor-not-allowed"
                      : "hover:bg-neutral-50 text-neutral-700"
                  }`}
                >
                  <span>{s.name}</span>
                  {s.id === org.customerStage && (
                    <CheckCircle2 className="w-3 h-3 text-neutral-900" />
                  )}
                </button>
              ))}
              <div className="border-t border-neutral-100 mt-1 pt-1">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    openDrawer();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-50 text-neutral-900 font-normal flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>고객 상세 보기</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cumulative Revenue */}
      <div className="flex items-baseline justify-between mb-2.5">
        <div>
          <span className="text-[10px] text-neutral-400 block font-normal">누적 매출</span>
          <span className="text-xs font-medium text-neutral-900">
            {formatCurrencyKR(org.totalRevenue)}
          </span>
        </div>
        <span className="text-[11px] text-neutral-400 font-normal">
          구매 {org.purchaseCount}회
        </span>
      </div>

      {/* Renewal D-Day & Last contact alerts */}
      <div className="space-y-1.5 mb-3 text-xs">
        <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-neutral-100">
          <span className="text-neutral-400 flex items-center gap-1 text-[11px] font-normal">
            <Calendar className="w-3 h-3 text-neutral-400" />
            <span>갱신·재구매</span>
          </span>
          <span
            className={`text-[11px] font-normal ${
              isRenewalUrgent ? "text-neutral-900" : "text-neutral-500"
            }`}
          >
            {renewalText}
          </span>
        </div>

        {noContactAlert && (
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-600 font-normal bg-white border border-neutral-200 rounded-lg p-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
            <span>{lastContactDays}일간 소통 부재</span>
          </div>
        )}
      </div>

      {/* Loyal Customer Prompt */}
      {isLoyalEligible && org.customerStage !== "loyal" && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setLoyalRecommendationOrg(org);
          }}
          className="mb-2 p-2 rounded-lg bg-white border border-neutral-200 text-xs font-normal flex items-center justify-between cursor-pointer hover:border-neutral-800 transition-colors"
        >
          <div className="flex items-center gap-1.5 text-neutral-800">
            <Sparkles className="w-3 h-3 text-neutral-400" />
            <span>충성 고객 조건 달성</span>
          </div>
          <span className="underline text-[11px] text-neutral-400">추천 &gt;</span>
        </div>
      )}

      {/* Bottom Footer Tags */}
      <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-xs text-neutral-400 font-normal">
        <span>
          최근:{" "}
          {org.lastPurchaseAt
            ? new Date(org.lastPurchaseAt).toLocaleDateString("ko-KR", {
                month: "numeric",
                day: "numeric",
              })
            : "없음"}
        </span>
        <span>
          {lastContactDays !== undefined ? `${lastContactDays}일 전 접촉` : "접촉 없음"}
        </span>
      </div>
    </div>
  );
}
