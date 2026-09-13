import Link from "next/link";
import { PanelLeftClose, X } from "lucide-react";
import { SidebarItems } from "./SidebarItem";
import { usePathname } from "next/navigation";

interface OpenSidebarProps {
  closeMobileSidebar: () => void;
  setIsCollapsed: (isCollapsed: boolean) => void;
}

export default function OpenSidebar({
  closeMobileSidebar,
  setIsCollapsed,
}: OpenSidebarProps) {

  const pathname = usePathname();

  return (
    <div className="bg-background text-foreground flex min-w-0 flex-1 flex-col">
      <div className="flex items-center justify-between px-3 pt-6">
        <h2 className="text-primary font-serif text-[17px] font-bold italic">Dashboard</h2>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            className="text-foreground/60 hover:bg-primary/10 hover:text-primary hidden rounded-md p-1 lg:block"
            aria-label="사이드바 접기"
            title="사이드바 접기"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="text-foreground/60 hover:bg-primary/10 hover:text-primary rounded-md p-1 lg:hidden"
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
                <p className="text-foreground/50 text-[9px] font-bold">{group.label}</p>
                <span className="text-foreground/30 text-[10px]">−</span>
              </div>
            )}
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = Boolean(
                  item.href &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`)),
                );
                const className = `flex h-9 w-full items-center justify-between rounded-md px-2 text-[12px] font-semibold transition-colors ${active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/70 hover:bg-primary/10 hover:text-primary"
                  }`;
                const content = (
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.8}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                );

                return (
                  <Link
                    key={`${group.label}-${item.label}`}
                    href={item.href}
                    onClick={closeMobileSidebar}
                    className={className}
                  >
                    {content}
                  </Link>
                )
              })}
            </nav>
          </section>
        ))}
      </div>
    </div>
  );
}
