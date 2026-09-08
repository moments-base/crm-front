"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import { Search, Calendar, Plus, X, Home } from "lucide-react";

export function TopNav() {
  const {
    searchQuery,
    setSearchQuery,
    setIsNewDealModalOpen,
    isBackendConnected,
    refreshFromBackend,
  } = useCRM();

  const pathname = usePathname();

  // Do not render TopNav on /dashboard (Today's Dashboard)
  if (pathname === "/dashboard") {
    return null;
  }

  const getBreadcrumb = () => {
    switch (pathname) {
      case "/dashboard/sales":
        return { parent: "Pipelines", current: "영업 퍼널 칸반" };
      case "/dashboard/customers":
        return { parent: "Pipelines", current: "고객 퍼널 칸반" };
      case "/dashboard/analytics":
        return { parent: "Analytics", current: "퍼널 & 병목 분석" };
      case "/dashboard":
      default:
        return { parent: "Main Menu", current: "Dashboard (오늘의 대시보드)" };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="h-18 border-b border-neutral-200/80 bg-white sticky top-0 z-20 px-8 sm:px-12 lg:px-16 flex items-center justify-between gap-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs">
        <Link
          href="/"
          className="text-neutral-400 hover:text-neutral-900 transition-colors p-1 rounded-md"
          title="랜딩 페이지"
        >
          <Home className="w-3.5 h-3.5" />
        </Link>
        <span className="text-neutral-300">/</span>
        <span className="text-neutral-400 font-normal">{breadcrumb.parent}</span>
        <span className="text-neutral-300">/</span>
        <div className="font-normal text-neutral-900 text-xs">
          <span>{breadcrumb.current}</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative w-64 md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-neutral-200 rounded-xl text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Backend Status Indicator */}
        <button
          onClick={() => refreshFromBackend()}
          className="cursor-pointer hidden md:flex items-center gap-2 px-3 py-2 text-xs font-normal border border-neutral-200 bg-white rounded-xl transition-colors hover:bg-neutral-50 text-neutral-600"
          title="클릭하여 백엔드(:8080) 재연결 시도"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isBackendConnected === true
                ? "bg-emerald-500 animate-pulse"
                : isBackendConnected === false
                ? "bg-amber-400"
                : "bg-neutral-300"
            }`}
          />
          <span>
            {isBackendConnected === true
              ? "백엔드 연동 (:8080)"
              : isBackendConnected === false
              ? "로컬 모드 (오프라인)"
              : "연결 확인 중"}
          </span>
        </button>

        {/* Date Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 text-xs font-normal text-neutral-600 bg-white border border-neutral-200 rounded-xl">
          <Calendar className="w-3.5 h-3.5 text-neutral-400" />
          <span>
            {new Date().getFullYear()}.
            {String(new Date().getMonth() + 1).padStart(2, "0")} (오늘)
          </span>
        </div>

        {/* New Deal Primary Button */}
        <button
          onClick={() => setIsNewDealModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">새 딜 추가</span>
        </button>
      </div>
    </header>
  );
}
