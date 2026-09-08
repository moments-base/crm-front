"use client";

import React, { useState } from "react";
import { Organization, PipelineStage, CustomerStage } from "@/types/crm";
import { useCRM } from "@/context/CRMContext";
import { formatCurrencyKR, getDaysSince, getDaysUntil, checkLoyalEligibility } from "@/lib/analytics";
import {
  Calendar,
  MoreVertical,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

export interface CustomerCardProps {
  org: Organization;
  stage?: PipelineStage;
  customerStages?: PipelineStage[];
  onMoveStage?: (orgId: string, stageId: CustomerStage) => void;
  onSelectOrg?: (orgId: string) => void;
  onRecommendLoyal?: (org: Organization) => void;
}

export function CustomerCard({
  org,
  stage,
  customerStages: propStages,
  onMoveStage,
  onSelectOrg,
  onRecommendLoyal,
}: CustomerCardProps) {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Outside CRMProvider
  }

  const customerStages = propStages || crmContext?.customerStages || [];
  const moveCustomerStage = onMoveStage || crmContext?.moveCustomerStage || (() => {});
  const setSelectedOrgId = onSelectOrg || crmContext?.setSelectedOrgId || (() => {});
  const setLoyalRecommendationOrg = onRecommendLoyal || crmContext?.setLoyalRecommendationOrg || (() => {});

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
    const diffDays = getDaysUntil(org.renewalExpectedAt);
    if (diffDays < 0) {
      renewalText = `만료 ${Math.abs(diffDays)}일 경과`;
      isRenewalUrgent = true;
    } else if (diffDays === 0) {
      renewalText = "오늘 갱신일";
      isRenewalUrgent = true;
    } else if (diffDays <= 30) {
      renewalText = `갱신 D-${diffDays}`;
      isRenewalUrgent = diffDays <= 7;
    } else {
      renewalText = `${org.renewalExpectedAt.slice(0, 10)} 갱신`;
    }
  }

  const isEligibleForLoyal =
    org.customerStage !== "loyal" && checkLoyalEligibility(org);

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
              {customerStages.map((s: PipelineStage) => (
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
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cumulative Revenue & Purchase Count */}
      <div className="flex items-baseline justify-between mt-3">
        <div className="text-xs font-medium text-neutral-900">
          {formatCurrencyKR(org.totalRevenue)}
        </div>
        <div className="text-[11px] font-normal text-neutral-400">
          누적 {org.purchaseCount}회 구매
        </div>
      </div>

      {/* Renewal / Contract Period Status */}
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-normal border ${
            isRenewalUrgent
              ? "bg-white text-neutral-900 border-neutral-900 font-medium"
              : "bg-white text-neutral-500 border-neutral-200"
          }`}
        >
          <Calendar className="w-3 h-3 text-neutral-400" />
          <span>{renewalText}</span>
        </span>

        {lastContactDays !== undefined && (
          <span
            className={`text-[10px] font-normal ${
              noContactAlert ? "text-neutral-900 font-medium" : "text-neutral-400"
            }`}
          >
            {lastContactDays === 0 ? "오늘 소통" : `${lastContactDays}일 전 소통`}
          </span>
        )}
      </div>

      {/* Loyal Promotion Recommendation Pill */}
      {isEligibleForLoyal && (
        <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-neutral-900 text-[11px] font-normal">
            <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
            <span>VIP 충성 고객 승급 가능</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLoyalRecommendationOrg(org);
            }}
            className="px-2 py-0.5 text-[10px] font-normal bg-white text-neutral-900 rounded-md border border-neutral-200 hover:border-neutral-900 transition-colors"
          >
            승급 검토
          </button>
        </div>
      )}

      {/* Hover Drawer Hint */}
      <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="p-1 rounded-md bg-white border border-neutral-200 text-neutral-400 shadow-2xs hover:text-neutral-900 inline-block">
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
