import Link from "next/link";
import { PanelLeftClose, X } from "lucide-react";
import { SidebarItems } from "./SidebarItem";

interface ExpandedSidebarProps {
  closeMobileSidebar: () => void;
  setIsCollapsed: (isCollapsed: boolean) => void;
  pathname: string;
}

export default function ExpandedSidebar({
  closeMobileSidebar,
  setIsCollapsed,
  pathname,
}: ExpandedSidebarProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-sidebar-surface">
      <div className="flex items-center justify-between px-3 pt-6">
        <h2 className="text-primary font-serif text-[17px] font-bold italic">Dashboard</h2>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            className="text-sidebar-muted hover:bg-sidebar-active hidden rounded-md p-1 lg:block"
            aria-label="사이드바 접기"
            title="사이드바 접기"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="text-sidebar-muted hover:bg-sidebar-active rounded-md p-1 lg:hidden"
            aria-label="사이드바 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="px-3 py-3" />

      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-5">
        {SidebarItems.map((group) => (
          <section key={group.label || "personal"} className="mb-5">
            {group.label && (
              <div className="mb-1 flex items-center justify-between px-1">
                <p className="text-sidebar-muted text-[9px] font-bold">{group.label}</p>
                <span className="text-sidebar-subtle text-[10px]">−</span>
              </div>
            )}
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = Boolean(
                  item.href &&
                    (pathname === item.href || pathname.startsWith(`${item.href}/`)),
                );
                const className = `flex h-9 w-full items-center justify-between rounded-md px-2 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-sidebar-active text-primary"
                    : "text-sidebar-text hover:bg-sidebar-active hover:text-primary"
                }`;
                const content = (
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className="text-sidebar-muted h-4 w-4 shrink-0"
                      strokeWidth={1.8}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                );

                return item.href ? (
                  <Link
                    key={`${group.label}-${item.label}`}
                    href={item.href}
                    onClick={closeMobileSidebar}
                    className={className}
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    key={`${group.label}-${item.label}`}
                    type="button"
                    className={className}
                  >
                    {content}
                  </button>
                );
              })}
            </nav>
          </section>
        ))}
      </div>
    </div>
  );
}
