"use client";

import React, { useState } from "react";
import { Deal, PipelineStage, Organization, Contact, CustomerResponse } from "@/types/crm";
import { SALES_STAGES } from "../_hook/useSalesData";
import { formatCurrencyKR, getDaysSince } from "@/lib/analytics";
import {
  Calendar,
  User,
  MoreVertical,
  CheckCircle,
  ExternalLink,
  MessageSquareQuote,
} from "lucide-react";

export interface DealCardProps {
  deal: Deal;
  stage: PipelineStage;
  customer?: CustomerResponse;
  org?: Organization;
  contact?: Contact;
  salesStages?: PipelineStage[];
  onRequestTransition?: (dealId: string, stageId: string) => void;
  onSelectDeal?: (dealId: string, orgId?: string) => void;
}

export function DealCard({
  deal,
  stage,
  customer: propCustomer,
  org,
  contact,
  salesStages = [],
  onRequestTransition,
  onSelectDeal,
}: DealCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const customer = deal.customer || propCustomer;
  const stages = salesStages && salesStages.length > 0 ? salesStages : SALES_STAGES;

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
    onSelectDeal?.(deal.id, customer?.id || org?.id);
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
            {customer?.companyName || org?.companyName || org?.name || "고객사"}
          </h4>
          <p className="text-[11px] text-neutral-400 truncate mt-0.5 font-normal">
            {deal.name}
          </p>
        </div>

        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <MoreVertical className="w-3.5 h-3.5" />
          </button>

          {menuOpen && (
            <>
              {/* Invisible backdrop to dismiss dropdown on outside click */}
              <div
                className="fixed inset-0 z-30"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-6 w-44 bg-white rounded-xl shadow-lg border border-neutral-200 py-1 z-40 text-xs animate-fadeIn">
                <div className="px-3 py-1 text-[10px] font-normal text-neutral-400 uppercase tracking-wider border-b border-neutral-100 mb-1">
                  단계 이동
                </div>
                {stages.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.id === deal.stageId}
                    onClick={() => {
                      setMenuOpen(false);
                      onRequestTransition?.(deal.id, s.id);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs font-normal ${
                      s.id === deal.stageId
                        ? "text-neutral-300 cursor-not-allowed bg-neutral-50"
                        : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 cursor-pointer"
                    }`}
                  >
                    <span>{s.name}</span>
                    {s.id === deal.stageId && <CheckCircle className="w-3 h-3 text-neutral-400" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Amount & Probability Row */}
      <div className="flex items-baseline justify-between mt-3">
        <div className="text-xs font-medium text-neutral-900">
          {formatCurrencyKR(deal.expectedAmount || 0)}
        </div>
        <div className="text-[11px] font-normal text-neutral-400">
          확률 {Math.round((deal.probability ?? 0) * 100)}%
        </div>
      </div>

      {/* Dwell Days & Risk Warning Pill */}
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-normal border ${
            isStagnant
              ? "bg-white text-neutral-900 border-neutral-900 font-medium"
              : "bg-white text-neutral-500 border-neutral-200"
          }`}
        >
          {dwellDays === 0 ? "오늘 진입" : `${dwellDays}일 체류`}
        </span>

        {lastResponseDays !== undefined && (
          <span className="inline-flex items-center text-[10px] font-normal text-neutral-400">
            {lastResponseDays === 0 ? "오늘 인바운드" : `${lastResponseDays}일 전 회신`}
          </span>
        )}
      </div>

      {/* Next Action Box */}
      <div className="mt-3 pt-2.5 border-t border-neutral-100 flex flex-col gap-1 text-[11px]">
        {deal.nextAction ? (
          <div className="flex items-start gap-1.5 text-neutral-600 font-normal">
            <span className="text-[10px] px-1 rounded bg-neutral-100 text-neutral-500 shrink-0 mt-0.5">
              Next
            </span>
            <span className="line-clamp-1">{deal.nextAction}</span>
          </div>
        ) : (
          <span className="text-neutral-400 italic text-[11px] font-normal">
            다음 액션 미입력
          </span>
        )}

        {/* Customer 특이사항 / 메모 프리뷰 */}
        {customer?.memo && (
          <div className="mt-1.5 px-2 py-1 rounded bg-neutral-50 border border-neutral-100/80 text-[10px] text-neutral-500 line-clamp-1 font-normal" title={customer.memo}>
            메모: {customer.memo}
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1">
          {deal.nextActionAt ? (
            <div className="flex items-center gap-1 font-normal">
              <Calendar className="w-3 h-3 text-neutral-400" />
              <span>{deal.nextActionAt.slice(5, 10)} 예정</span>
            </div>
          ) : (
            <div />
          )}

          {customer ? (
            <div className="flex items-center gap-1 font-normal text-neutral-600" title={`${customer.name} (고객/담당자)`}>
              <User className="w-3 h-3 text-neutral-400" />
              <span className="truncate max-w-[85px]">
                {customer.name}
              </span>
            </div>
          ) : contact ? (
            <div className="flex items-center gap-1 font-normal text-neutral-500">
              <User className="w-3 h-3 text-neutral-400" />
              <span className="truncate max-w-[80px]">
                {contact.name} {contact.jobTitle}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Hover Drawer Hint */}
      <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="p-1 rounded-md bg-white border border-neutral-200 text-neutral-400 shadow-2xs hover:text-neutral-900 inline-block">
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
