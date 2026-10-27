"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import OpenSidebar from "./OpenSidebar";

export default function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeMobileSidebar = () => setIsMobileOpen(false);

  return (
    <>
      {/* Mobile Top Header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-700 hover:bg-primary hover:text-primary transition-colors"
            aria-label="사이드바 열기"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-base font-extrabold tracking-tight text-primary">
            MomentsBase
          </span>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 lg:block">
        <div className="text-foreground flex h-full">
          <OpenSidebar closeMobileSidebar={closeMobileSidebar} />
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
          <aside className="animate-slideRight fixed inset-y-0 left-0 h-full w-[280px] max-w-[85vw] bg-white shadow-2xl">
            <OpenSidebar closeMobileSidebar={closeMobileSidebar} />
          </aside>
        </div>
      )}
    </>
  );
}
