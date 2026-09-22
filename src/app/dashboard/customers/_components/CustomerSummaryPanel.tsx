"use client";

import Image from "next/image";
import {
  Sparkles,
  RefreshCw,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useState } from "react";
import type { CustomerResponse } from "@/types/customer";
import { useCustomerAiSummary } from "../_hook/useCustomerAiSummary";

interface CustomerSummaryPanelProps {
  customer: CustomerResponse;
  onClose: () => void;
  onUpdated: () => void;
}

export default function CustomerSummaryPanel({
  customer,
  onClose,
}: CustomerSummaryPanelProps) {
  const {
    summaries,
    latestSummary,
    isLoading,
    isGenerating,
    error,
    generateSummary,
  } = useCustomerAiSummary(customer.id);

  const [selectedHistoryIndex, setSelectedHistoryIndex] = useState<number>(0);
  const fallbackSummary = customer.aiSummary
    ? {
      keyNeeds: customer.aiSummary.aiSummaryKeyNeeds,
      progress: customer.aiSummary.aiSummaryProgress,
      nextAction: customer.aiSummary.aiSummaryNextAction,
    }
    : null;
  const currentSummary = summaries[selectedHistoryIndex] || latestSummary || fallbackSummary;

  return (
    <aside
      aria-label="AI 고객 요약"
      className="fixed inset-0 z-[60] flex h-full w-full flex-col bg-background animate-fadeIn sm:static sm:z-auto sm:w-96 sm:animate-slideLeft sm:border-l sm:border-primary/15 sm:shadow-2xl"
    >
      {/* Header */}
      <header className="flex items-center justify-between border-b border-primary/10 bg-white px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-primary/15 bg-white shadow-xs">
            <Image
              src="/charator.png"
              alt="캐릭터"
              width={40}
              height={40}
              className="h-full w-full object-cover scale-110"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-sub">
              AI SUMMARY & BRIEFING
            </div>
            <h2 className="text-base font-bold text-primary">
              {customer.name} 요약
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedHistoryIndex(0);
              void generateSummary();
            }}
            disabled={isGenerating}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${isGenerating ? "animate-spin" : ""}`} />
            {isGenerating ? "분석 중..." : "AI 새로고침"}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="요약 닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/80 p-3 text-xs text-red-600"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-3.5 py-2 animate-pulse">
            <div className="h-24 rounded-2xl bg-slate-200/80" />
            <div className="h-24 rounded-2xl bg-slate-200/80" />
            <div className="h-24 rounded-2xl bg-slate-200/80" />
          </div>
        )}

        {/* Generating Overlay State */}
        {isGenerating && !isLoading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-accent/30 bg-accent/5 p-6 text-center space-y-3 animate-fadeIn">
            <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-white bg-white shadow-md animate-bounce">
              <Image
                src="/charator.png"
                alt="분석 중"
                width={56}
                height={56}
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div>
              <p className="text-xs font-bold text-primary">AI 브리핑 생성 중...</p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                고객 정보와 미팅 메모를 종합하여 요약하고 있습니다.
              </p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isGenerating && !currentSummary && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center space-y-3">
            <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white bg-slate-50 shadow-xs">
              <Image
                src="/charator.png"
                alt="캐릭터"
                width={64}
                height={64}
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-primary">생성된 AI 요약이 없습니다</p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-[240px]">
                상담 메모와 고객 정보를 바탕으로 AI가 핵심 브리핑을 만들어 드립니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void generateSummary()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-primary/90"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              AI 요약 생성하기
            </button>
          </div>
        )}

        {/* Summary Content Cards */}
        {!isLoading && currentSummary && (
          <div className="space-y-3.5 animate-fadeIn">
            {/* 1. Key Needs & Discussion (Sub / Secondary) */}
            <div className="rounded-2xl border border-sub/20 bg-white p-4 shadow-2xs">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-primary">
                <div className="grid h-6 w-6 place-items-center rounded-lg bg-sub/10 text-sub">
                  <Target className="h-3.5 w-3.5" />
                </div>
                <span>주요 니즈 및 논의 내용</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line bg-sub/5 p-3 rounded-xl border border-sub/10">
                {currentSummary.keyNeeds || "기록된 주요 니즈 정보가 없습니다."}
              </p>
            </div>

            {/* 2. Progress / Current Status (Accent) */}
            <div className="rounded-2xl border border-accent/30 bg-white p-4 shadow-2xs">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-primary">
                <div className="grid h-6 w-6 place-items-center rounded-lg bg-accent/15 text-accent">
                  <TrendingUp className="h-3.5 w-3.5" />
                </div>
                <span>현재 진행 상황</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line bg-accent/5 p-3 rounded-xl border border-accent/15">
                {currentSummary.progress || "기록된 진행 상황 정보가 없습니다."}
              </p>
            </div>

            {/* 3. Next Actions & Cautions (Highlight) */}
            <div className="rounded-2xl border border-highlight/30 bg-white p-4 shadow-2xs">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-primary">
                <div className="grid h-6 w-6 place-items-center rounded-lg bg-highlight/15 text-highlight">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <span>후속 조치 및 주의점</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line bg-highlight/5 p-3 rounded-xl border border-highlight/15">
                {currentSummary.nextAction || "기록된 후속 조치 정보가 없습니다."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer & Bottom History Navigation */}
      {(currentSummary?.createdAt || summaries.length > 1) && (
        <footer className="border-t border-primary/10 bg-white p-4 sm:px-6 space-y-3">
          {currentSummary?.createdAt && (
            <div className="flex items-center justify-end gap-1 px-1 text-[11px] text-slate-400 font-medium">
              <Clock className="h-3 w-3 text-accent" />
              <span>
                분석 일시:{" "}
                {new Date(currentSummary.createdAt).toLocaleString("ko-KR", {
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          )}

          {/* Bottom History Carousel / Controller */}
          {summaries.length > 1 && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-sub/15 bg-sub/5 p-2 text-xs">
              {/* Left Button: Newer / Latest */}
              <button
                type="button"
                onClick={() =>
                  setSelectedHistoryIndex((prev) => Math.max(0, prev - 1))
                }
                disabled={selectedHistoryIndex <= 0}
                aria-label="최신(이전) 요약"
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-primary/15 bg-white px-2.5 text-[11px] font-semibold text-primary shadow-2xs hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5 text-sub" />
                <span>최신</span>
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="font-bold text-primary text-xs">
                  {selectedHistoryIndex === 0
                    ? "최신 요약"
                    : `히스토리 #${summaries.length - selectedHistoryIndex}`}
                  <span className="ml-1 text-[11px] font-normal text-sub/70">
                    ({selectedHistoryIndex + 1}/{summaries.length})
                  </span>
                </span>
              </div>

              {/* Right Button: Older / Past */}
              <button
                type="button"
                onClick={() =>
                  setSelectedHistoryIndex((prev) =>
                    Math.min(summaries.length - 1, prev + 1)
                  )
                }
                disabled={selectedHistoryIndex >= summaries.length - 1}
                aria-label="과거(다음) 요약"
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-primary/15 bg-white px-2.5 text-[11px] font-semibold text-primary shadow-2xs hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white transition-colors"
              >
                <span>과거</span>
                <ChevronRight className="h-3.5 w-3.5 text-sub" />
              </button>
            </div>
          )}
        </footer>
      )}
    </aside>
  );
}
