"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Boxes,
  Building2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShoppingBag,
  Target,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type NavItem = {
  label: string;
  icon: typeof LayoutDashboard;
  href?: string;
};

const groups: Array<{ label: string; items: NavItem[] }> = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Deals", icon: ClipboardList },
      { label: "Products", icon: Boxes },
      { label: "Customers", icon: Users, href: "/dashboard/customers" },
    ],
  },
  {
    label: "Tools",
    items: [
      { label: "Analytics", icon: BarChart3 },
      { label: "Marketing", icon: Target },
      { label: "Finance", icon: Building2 },
      { label: "Shipping & Fulfillment", icon: ShoppingBag },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col bg-[#f7f8fa] text-[#26334d]">
      <div className="flex h-14 items-center justify-between px-4">
        <Link href="/dashboard/customers" onClick={() => setIsMobileOpen(false)} className="flex items-center gap-2">
          <span className="grid h-7 w-7 grid-cols-2 gap-[2px] rounded-lg bg-[#0f2a5f] p-1.5 shadow-sm">
            <i className="rounded-[2px] bg-white" /><i className="rounded-[2px] bg-white/75" />
            <i className="rounded-[2px] bg-white/75" /><i className="rounded-[2px] bg-white" />
          </span>
          <span className="text-[15px] font-extrabold tracking-tight text-[#0f2a5f]">NextCRM</span>
        </Link>
        <button type="button" onClick={() => setIsMobileOpen(false)} className="rounded-md p-1 text-slate-400 lg:hidden" aria-label="메뉴 닫기">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="px-3 pb-3">
        <p className="mb-1.5 px-1 text-[9px] font-semibold text-slate-400">My team</p>
        <button type="button" className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2 shadow-sm">
          <span className="flex min-w-0 items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0f2a5f] text-[9px] font-bold text-white">C</span>
            <span className="truncate text-[11px] font-semibold">CRM Workspace</span>
          </span>
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {groups.map((group) => (
          <section key={group.label} className="mb-5">
            <p className="mb-1 px-2 text-[9px] font-semibold text-slate-400">{group.label}</p>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = Boolean(item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`)));
                const className = `flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors ${active ? "bg-[#e6ebf5] text-[#0f2a5f]" : "text-[#354158] hover:bg-slate-200/60"}`;
                const inside = (
                  <>
                    <span className="flex items-center gap-2.5"><Icon className={`h-3.5 w-3.5 ${active ? "text-[#0f2a5f]" : "text-slate-500"}`} />{item.label}</span>
                    {item.count && <span className="text-[9px] font-semibold text-slate-400">{item.count}</span>}
                  </>
                );
                return item.href ? (
                  <Link key={item.label} href={item.href} onClick={() => setIsMobileOpen(false)} className={className}>{inside}</Link>
                ) : (
                  <button key={item.label} type="button" className={className}>{inside}</button>
                );
              })}
            </nav>
          </section>
        ))}
      </div>

      <div className="border-t border-slate-200 px-3 py-3">
        <nav className="mb-3 space-y-0.5">
          <BottomItem icon={MessageSquare} label="Messages" count={2} />
          <BottomItem icon={Bell} label="Notifications" />
          <BottomItem icon={Settings} label="Settings" />
          <BottomItem icon={CircleHelp} label="Help center" />
        </nav>
        <div className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-slate-200/60">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0f2a5f] text-[10px] font-bold text-white">{(user?.name || "관리자").slice(0, 1)}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-bold text-[#26334d]">{user?.name || "관리자"}</p>
            <p className="truncate text-[9px] text-slate-400">{user?.email || "admin@nextcrm.com"}</p>
          </div>
          <button type="button" onClick={logout} title="로그아웃" className="rounded p-1 text-slate-400 hover:bg-white hover:text-[#0f2a5f]">
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center border-b border-slate-200 bg-[#f7f8fa] px-4 lg:hidden">
        <button type="button" onClick={() => setIsMobileOpen(true)} className="rounded-md p-2 text-[#0f2a5f]" aria-label="메뉴 열기"><Menu className="h-5 w-5" /></button>
        <span className="ml-2 text-sm font-extrabold text-[#0f2a5f]">NextCRM</span>
      </div>
      <aside className="sticky top-0 hidden h-screen w-56 shrink-0 border-r border-slate-200 lg:block">{sidebar}</aside>
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-slate-950/35" onClick={() => setIsMobileOpen(false)} aria-label="메뉴 닫기" />
          <aside className="relative h-full w-64 border-r border-slate-200 shadow-2xl">{sidebar}</aside>
        </div>
      )}
    </>
  );
}

function BottomItem({ icon: Icon, label, count }: { icon: typeof MessageSquare; label: string; count?: number }) {
  return (
    <button type="button" className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[10px] font-medium text-[#354158] hover:bg-slate-200/60">
      <span className="flex items-center gap-2.5"><Icon className="h-3.5 w-3.5 text-slate-500" />{label}</span>
      {count && <span className="text-[9px] text-slate-400">{count}</span>}
    </button>
  );
}
