"use client";

import React, { useState } from "react";
import { Deal, PipelineStage } from "@/types/crm";
import { useCRM } from "@/context/CRMContext";
import { formatCurrencyKR, getDaysSince } from "@/lib/analytics";
import {
  Calendar,
  Clock,
  User,
  MoreVertical,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

interface DealCardProps {
  deal: Deal;
  stage: PipelineStage;
}

export function DealCard({ deal, stage }: DealCardProps) {
  const {
    getOrgById,
    getContactById,
    requestDealTransition,
    setSelectedDealId,
    setSelectedOrgId,
    salesStages,
  } = useCRM();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const org = getOrgById(deal.organizationId);
  const contact = getContactById(deal.primaryContactId);

  const dwellDays = getDaysSince(deal.enteredCurrentStageAt);
  const isStagnant = dwellDays >= (stage.maxDaysWarning || 7);

  const lastResponseDays = org?.lastInboundAt ? getDaysSince(org.lastInboundAt) : undefined;

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", deal.id);
    e.dataTransfer.effectAllowed = "move";
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const openDrawer = () => {
    setSelectedDealId(deal.id);
    if (org) setSelectedOrgId(org.id);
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
      {/* Top Header: Company Name & Quick Action */}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-medium text-neutral-900 truncate">
            {org?.name || "고객사"}
          </h4>
          <p className="text-[11px] text-neutral-400 truncate mt-0.5 font-normal">
            {deal.name}
          </p>
        </div>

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
                단계 이동
              </div>
              {salesStages.map((s) => (
                <button
                  key={s.id}
                  disabled={s.id === deal.stageId}
                  onClick={() => {
                    setMenuOpen(false);
                    requestDealTransition(deal.id, s.id);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs font-normal ${
                    s.id === deal.stageId
                      ? "text-neutral-300 cursor-not-allowed"
                      : "hover:bg-neutral-50 text-neutral-700"
                  }`}
                >
                  <span>{s.name}</span>
                  {s.id === deal.stageId && <CheckCircle className="w-3 h-3 text-neutral-900" />}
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
                  <span>상세 보기</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Expected Amount */}
      <div className="flex items-baseline justify-between mb-2.5">
        <span className="text-xs font-medium text-neutral-900">
          {formatCurrencyKR(deal.expectedAmount || 0)}
        </span>
        {deal.probability !== undefined && (
          <span className="text-[11px] font-normal text-neutral-400">
            {Math.round(deal.probability * 100)}%
          </span>
        )}
      </div>

      {/* Contact Tag */}
      {contact && (
        <div className="flex items-center gap-1.5 text-xs text-neutral-600 mb-2.5 bg-white p-2 rounded-lg border border-neutral-100">
          <User className="w-3 h-3 text-neutral-400 shrink-0" />
          <span className="font-normal text-neutral-800 text-[11px]">
            {contact.name}
          </span>
          <span className="text-[10px] text-neutral-300">·</span>
          <span className="text-[11px] text-neutral-400 font-normal truncate">
            {contact.jobTitle || "담당자"}
          </span>
        </div>
      )}

      {/* Next Action Box */}
      <div className="mb-3">
        {deal.nextAction ? (
          <div className="text-xs bg-white border border-neutral-100 rounded-lg p-2">
            <div className="flex items-center gap-1 text-[10px] font-normal text-neutral-400 mb-0.5">
              <Calendar className="w-3 h-3 text-neutral-400" />
              <span>
                다음 행동:{" "}
                {deal.nextActionAt
                  ? new Date(deal.nextActionAt).toLocaleDateString("ko-KR", {
                      month: "numeric",
                      day: "numeric",
                    })
                  : "일정 미지정"}
              </span>
            </div>
            <p className="text-neutral-700 text-xs font-normal line-clamp-1">
              {deal.nextAction}
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-normal bg-white border border-neutral-200 rounded-lg p-2">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
            <span>다음 행동 및 후속 일정 없음</span>
          </div>
        )}
      </div>

      {/* Status Tags Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-xs">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-normal border border-neutral-200 text-neutral-600 bg-white">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isStagnant ? "bg-amber-500" : "bg-neutral-300"
            }`}
          />
          <span>{dwellDays}일 체류</span>
        </span>

        <span className="text-[11px] text-neutral-400 font-normal">
          {lastResponseDays !== undefined ? `${lastResponseDays}일 전 응답` : "응답 대기"}
        </span>
      </div>
    </div>
  );
}
