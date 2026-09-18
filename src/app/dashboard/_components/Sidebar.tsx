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

  const sidebar = (
    <div className="bg-background text-foreground flex h-full">
      {isOpen && (
        <CloseSidebar
          closeMobileSidebar={closeMobileSidebar}
          setIsOpen={setIsOpen}
          logout={logout}
        />
      )}

      {!isOpen && (
        <OpenSidebar
          closeMobileSidebar={closeMobileSidebar}
          setIsCollapsed={setIsOpen}
        />
      )}
    </div>
  );

  return (
    <>
      <div className="border-primary/10 bg-background sticky top-0 z-30 flex h-14 items-center border-b px-4 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            setIsMobileOpen(true);
          }}
          className="text-primary rounded-md p-2"
          aria-label="사이드바 열기"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-primary ml-2 text-sm font-bold">Moments Base</span>
      </div>

      <aside className={`border-primary/10 sticky top-0 hidden h-screen shrink-0 border-r transition-[width] duration-200 lg:block ${isOpen ? "w-11" : "w-[232px]"}`}>
        {sidebar}
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="bg-primary/40 absolute inset-0 backdrop-blur-[1px]"
            onClick={closeMobileSidebar}
            aria-label="사이드바 닫기"
          />
          <aside className="border-primary/10 relative h-full w-[280px] border-r shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}
    </>
  );
}
