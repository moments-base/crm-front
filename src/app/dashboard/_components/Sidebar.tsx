"use client";

import { useState } from "react";
import {
  Menu,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import CloseSidebar from "./CloseSidebar";
import OpenSidebar from "./OpenSidebar";

export default function Sidebar() {
  const { logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const closeMobileSidebar = () => setIsMobileOpen(false);

  return (
    <>
      {/* Mobile Top Header */}
      <div className="border-primary/10 bg-white/90 backdrop-blur-md sticky top-0 z-30 flex h-14 items-center justify-between border-b px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-700 hover:bg-slate-100 hover:text-[#224248] transition-colors"
            aria-label="사이드바 열기"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-base font-extrabold tracking-tight text-[#224248]">
            Moments Base
          </span>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`border-primary/10 sticky top-0 hidden h-screen shrink-0 border-r transition-[width] duration-200 lg:block ${
          isOpen ? "w-[60px]" : "w-[240px]"
        }`}
      >
        <div className="bg-background text-foreground flex h-full">
          {isOpen ? (
            <CloseSidebar
              closeMobileSidebar={closeMobileSidebar}
              setIsOpen={setIsOpen}
              logout={logout}
            />
          ) : (
            <OpenSidebar
              closeMobileSidebar={closeMobileSidebar}
              setIsCollapsed={setIsOpen}
            />
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
            onClick={closeMobileSidebar}
            aria-hidden="true"
          />
          <aside className="animate-slideRight border-primary/10 fixed inset-y-0 left-0 h-full w-[280px] max-w-[85vw] border-r bg-white shadow-2xl">
            <OpenSidebar
              closeMobileSidebar={closeMobileSidebar}
              setIsCollapsed={setIsOpen}
            />
          </aside>
        </div>
      )}
    </>
  );
}
