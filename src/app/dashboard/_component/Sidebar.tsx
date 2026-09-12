"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import CollapsedSidebar from "./CollapsedSidebar";
import ExpandedSidebar from "./ExpandedSidebar";


export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const closeMobileSidebar = () => setIsMobileOpen(false);

  const sidebar = (
    <div className="bg-sidebar text-sidebar-text flex h-full">
      {isCollapsed && (
        <CollapsedSidebar
          closeMobileSidebar={closeMobileSidebar}
          setIsCollapsed={setIsCollapsed}
          logout={logout}
        />
      )}

      {!isCollapsed && (
        <ExpandedSidebar
          closeMobileSidebar={closeMobileSidebar}
          setIsCollapsed={setIsCollapsed}
          pathname={pathname}
        />
      )}
    </div>
  );

  return (
    <>
      <div className="border-sidebar-border bg-sidebar sticky top-0 z-30 flex h-14 items-center border-b px-4 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setIsCollapsed(false);
            setIsMobileOpen(true);
          }}
          className="text-primary rounded-md p-2"
          aria-label="사이드바 열기"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-primary ml-2 text-sm font-bold">NextCRM</span>
      </div>

      <aside className={`border-sidebar-border sticky top-0 hidden h-screen shrink-0 border-r transition-[width] duration-200 lg:block ${isCollapsed ? "w-11" : "w-[196px]"}`}>
        {sidebar}
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="bg-sidebar-overlay absolute inset-0 backdrop-blur-[1px]"
            onClick={closeMobileSidebar}
            aria-label="사이드바 닫기"
          />
          <aside className="border-sidebar-border relative h-full w-[250px] border-r shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}
    </>
  );
}
