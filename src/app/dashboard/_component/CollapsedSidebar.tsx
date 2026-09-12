import {
  Braces,
  CalendarDays,
  Focus,
  Folder,
  Inbox,
  Link,
  LogOut,
  Palette,
  PanelLeftOpen,
} from "lucide-react";
import { SidebarItems, SubItemType } from "./SidebarItem";


const railItems = [Focus, Inbox, Braces, Palette, Folder, CalendarDays];

interface CollapsedSidebarProps {
  closeMobileSidebar: () => void;
  setIsCollapsed: (isCollapsed: boolean) => void;
  logout: () => void;
}

export default function CollapsedSidebar({
  closeMobileSidebar,
  setIsCollapsed,
  logout,
}: CollapsedSidebarProps) {
  return (
    <div className="border-sidebar-border flex w-11 shrink-0 flex-col items-center border-r py-2">
      <Link
        href="/dashboard/customers"
        onClick={closeMobileSidebar}
        aria-label="NextCRM 홈"
        className="bg-primary text-primary-foreground grid h-8 w-8 place-items-center rounded-sm shadow-sm"
      >
        <span className="border-primary-foreground h-4 w-4 rounded-full border-2 border-dashed" />
      </Link>

      <nav className="mt-4 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          aria-label="사이드바 펼치기"
          title="사이드바 펼치기"
          className="text-sidebar-muted hover:bg-sidebar-active hover:text-primary grid h-8 w-8 place-items-center rounded-md transition-colors"
        >
          <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {SidebarItems.map((group) => (
                  <section key={group.label || "personal"} className="mb-5">
                    {group.label && (
                      <div className="mb-1 flex items-center justify-between px-1">
                        <p className="text-sidebar-muted text-[9px] font-bold">{group.label}</p>
                        <span className="text-sidebar-subtle text-[10px]">−</span>
                      </div>
                    )}
                    <nav className="space-y-0.5">
                      {group.items.map((item) => (
                        <SidebarItemEntry
                          key={`${group.label}-${item.label}`}
                          item={item}
                          active={Boolean(
                            item.href &&
                            (pathname === item.href || pathname.startsWith(`${item.href}/`)),
                          )}
                          onNavigate={closeMobileSidebar}
                        />
                      ))}
                    </nav>
                  </section>
                ))}
        {railItems.map((Icon, index) => (
          <button
            key={index}
            type="button"
            aria-label={`도구 ${index + 1}`}
            className={`grid h-8 w-8 place-items-center rounded-md transition-colors ${index === 1
              ? "bg-sidebar-active text-primary"
              : "text-sidebar-muted hover:bg-sidebar-active hover:text-primary"
              }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </button>
        ))}
      </nav>

      <button
        type="button"
        onClick={logout}
        aria-label="로그아웃"
        title="로그아웃"
        className="text-sidebar-muted hover:bg-sidebar-active hover:text-primary mt-auto grid h-8 w-8 place-items-center rounded-md transition-colors"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  )
}

function SidebarItemEntry({
  item,
  active,
  onNavigate,
}: {
  item: SubItemType;
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  const className = `flex h-9 w-full items-center justify-between rounded-md px-2 text-[12px] font-semibold transition-colors ${
    active
      ? "bg-sidebar-active text-primary"
      : "text-sidebar-text hover:bg-sidebar-active hover:text-primary"
  }`;

  const content = (
    <>
      <span className="flex min-w-0 items-center gap-2.5">
        <Icon className="text-sidebar-muted h-4 w-4 shrink-0" strokeWidth={1.8} />
        <span className="truncate">{item.label}</span>
      </span>
    </>
  );

  return item.href ? (
    <Link href={item.href} onClick={onNavigate} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" className={className}>
      {content}
    </button>
  );
}
