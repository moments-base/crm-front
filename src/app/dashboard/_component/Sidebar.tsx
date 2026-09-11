"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  Kanban,
  PanelLeftClose,
  PanelLeft,
  LogOut,
  User,
} from "lucide-react";

export function Sidebar() {
  const { setActiveFilter } = useCRM();
  const { user, logout } = useAuth();

  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleNavClick = () => {
    setActiveFilter("all");
  };

  const isCustomersActive =
    pathname === "/dashboard/customers" || pathname === "/dashboard";
  const isSalesActive = pathname === "/dashboard/sales";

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
            href="/dashboard/customers"
            onClick={handleNavClick}
            className="flex items-center gap-3 overflow-hidden group"
            title="고객 관리로 이동"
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
                  고객 관계 관리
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
              {/* Customer Management */}
              <Link
                href="/dashboard/customers"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  isCustomersActive
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <Users
                  className={`w-4 h-4 shrink-0 ${
                    isCustomersActive ? "text-neutral-900" : "text-neutral-400"
                  }`}
                />
                {!isCollapsed && <span>고객 관리 (Customers)</span>}
              </Link>

              {/* Sales Funnel */}
              <Link
                href="/dashboard/sales"
                onClick={handleNavClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                  isSalesActive
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 font-normal"
                }`}
              >
                <Kanban
                  className={`w-4 h-4 shrink-0 ${
                    isSalesActive ? "text-neutral-900" : "text-neutral-400"
                  }`}
                />
                {!isCollapsed && <span>영업 퍼널 (Sales)</span>}
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Profile Row */}
      <div className="p-4 border-t border-neutral-100">
        <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-neutral-200">
          <div className="flex items-center gap-2.5 min-w-0">
            {user?.picture ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.picture}
                alt={user.name}
                className="w-7 h-7 rounded-lg object-cover shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-lg bg-neutral-900 text-white font-normal flex items-center justify-center text-xs shrink-0">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : "KM"}
              </div>
            )}
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-normal text-neutral-900 truncate">
                  {user?.name || "관리자"}
                </div>
                <div className="text-[11px] text-neutral-400 truncate font-normal">
                  {user?.email || "admin@crm.com"}
                </div>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <button
              type="button"
              onClick={logout}
              title="로그아웃"
              className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
