"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import {
  LayoutDashboard,
  Kanban,
  Users,
  LineChart,
  Plus,
  RotateCcw,
  FileSpreadsheet,
  LogOut,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";

export function Sidebar() {
  const {
    setActiveFilter,
    setIsNewDealModalOpen,
    setIsCSVModalOpen,
    resetData,
    isBackendConnected,
    refreshFromBackend,
  } = useCRM();

  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleNavClick = () => {
    setActiveFilter("all");
  };

  return (
    <aside
      className={`sticky top-0 h-screen bg-white border-r border-neutral-200/80 flex flex-col justify-between transition-all duration-200 z-30 shrink-0 ${
        isCollapsed ? "w-20" : "w-68"
      }`}
    >
      {/* Top Brand */}
      <div>
        <div className="h-18 flex items-center justify-between px-6 border-b border-neutral-100">
          <Link
            href="/"
            onClick={handleNavClick}
            className="flex items-center gap-3 overflow-hidden group"
            title="랜딩 페이지로 이동"
          >
            <div className="w-8 h-8 rounded-lg bg-neutral-900 text-white font-normal flex items-center justify-center text-sm shrink-0 group-hover:bg-neutral-800 transition-colors">
              M
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-medium text-neutral-900 text-sm tracking-tight">
                  NextCRM
                </span>
                <span className="text-[11px] text-neutral-400 font-normal">
                  B2B Scaleup
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
            title={isCollapsed ? "사이드바 펼치기" : "사이드바 접기"}
          >
            {isCollapsed ? (
              <PanelLeft className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="px-4 py-6 space-y-7 overflow-y-auto max-h-[calc(100vh-160px)] no-scrollbar">
          {/* Section: MAIN MENU */}
          <div>
            {!isCollapsed && (
              <div className="px-3 mb-2 text-[10px] font-normal text-neutral-400 uppercase tracking-wider">
                MAIN MENU
              </div>
            )}

            <nav className="space-y-1">
              {/* Dashboard */}
              <Link
                href="/dashboard"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  pathname === "/dashboard"
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>Dashboard (오늘의 대시보드)</span>}
              </Link>

              {/* Sales Funnel */}
              <Link
                href="/dashboard/sales"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  pathname === "/dashboard/sales"
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <Kanban className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>영업 퍼널 (Sales)</span>}
              </Link>

              {/* Customer Funnel */}
              <Link
                href="/dashboard/customers"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  pathname === "/dashboard/customers"
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <Users className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>고객 생애주기 (Customer)</span>}
              </Link>

              {/* Funnel & Bottleneck Analytics */}
              <Link
                href="/dashboard/analytics"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  pathname === "/dashboard/analytics"
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <LineChart className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>퍼널·병목 분석</span>}
              </Link>
            </nav>
          </div>

          {/* Section: SETTINGS & TOOLS */}
          <div>
            {!isCollapsed && (
              <div className="px-3 mb-2 text-[10px] font-normal text-neutral-400 uppercase tracking-wider">
                TOOLS & ACTIONS
              </div>
            )}

            <nav className="space-y-0.5">
              <button
                onClick={() => setIsNewDealModalOpen(true)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-normal text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
              >
                <Plus className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>새 딜 / 리드 등록</span>}
              </button>

              <button
                onClick={() => setIsCSVModalOpen(true)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-normal text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>CSV 백업 / 가져오기</span>}
              </button>

              <button
                onClick={() => {
                  if (confirm("목데이터를 초기 상태로 리셋하시겠습니까?")) resetData();
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-normal text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4 shrink-0 text-neutral-400" />
                {!isCollapsed && <span>샘플 데이터 초기화</span>}
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Backend Status Card */}
      <div className="px-4 py-2">
        {!isCollapsed ? (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isBackendConnected === true
                    ? "bg-emerald-500 animate-pulse"
                    : isBackendConnected === false
                    ? "bg-amber-400"
                    : "bg-neutral-300"
                }`}
              />
              <span className="truncate font-normal text-neutral-700 text-[11px]">
                {isBackendConnected === true
                  ? "Spring Boot 연동 (:8080)"
                  : isBackendConnected === false
                  ? "로컬 모드 (오프라인)"
                  : "연결 확인 중..."}
              </span>
            </div>
            <button
              onClick={() => refreshFromBackend()}
              className="text-[10px] text-neutral-500 hover:text-neutral-900 transition-colors shrink-0 ml-1 underline cursor-pointer"
              title="백엔드 재연결 시도"
            >
              재연결
            </button>
          </div>
        ) : (
          <div
            onClick={() => refreshFromBackend()}
            className="flex justify-center p-2 rounded-xl bg-neutral-50 border border-neutral-200/70 cursor-pointer"
            title={
              isBackendConnected === true
                ? "Spring Boot 연동 (:8080)"
                : isBackendConnected === false
                ? "로컬 모드 (오프라인) - 클릭 시 재연결"
                : "연결 확인 중"
            }
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isBackendConnected === true
                  ? "bg-emerald-500"
                  : isBackendConnected === false
                  ? "bg-amber-400"
                  : "bg-neutral-300"
              }`}
            />
          </div>
        )}
      </div>

      {/* Bottom Profile Row */}
      <div className="p-4 border-t border-neutral-100">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white border border-neutral-200">
          <div className="w-7 h-7 rounded-lg bg-neutral-900 text-white font-normal flex items-center justify-center text-xs shrink-0">
            KM
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-xs font-normal text-neutral-900 truncate">
                김민우 대표
              </div>
              <div className="text-[11px] text-neutral-400 truncate font-normal">
                ceo@scaleup.kr
              </div>
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={() => resetData()}
              title="초기화"
              className="p-1 text-neutral-400 hover:text-neutral-900 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
