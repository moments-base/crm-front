import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, PanelLeftOpen } from "lucide-react";
import { SidebarItems } from "./SidebarItem";

interface CloseSidebarProps {
  closeMobileSidebar: () => void;
  setIsOpen: (isOpen: boolean) => void;
  logout: () => void;
}

export default function CloseSidebar({
  closeMobileSidebar,
  setIsOpen,
  logout,
}: CloseSidebarProps) {

  const pathname = usePathname();

  return (
    <div className="border-primary/10 bg-background flex w-11 shrink-0 flex-col items-center border-r py-2 text-foreground">
      <Link
        href="/dashboard/customers"
        onClick={closeMobileSidebar}
        aria-label="MomentBase 홈"
        className="bg-primary text-primary-foreground grid h-8 w-8 place-items-center rounded-sm shadow-sm"
      >
        <span className="border-primary-foreground h-4 w-4 rounded-full border-2 border-dashed" />
      </Link>

      <nav className="mt-4 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="사이드바 펼치기"
          title="사이드바 펼치기"
          className="text-foreground/60 hover:bg-primary/10 hover:text-primary grid h-8 w-8 place-items-center rounded-md transition-colors"
        >
          <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {SidebarItems.map((group) => (
          <section key={group.label || "personal"} className="mb-5">
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = Boolean(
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
      </nav>

      <button
        type="button"
        onClick={logout}
        aria-label="로그아웃"
        title="로그아웃"
        className="text-foreground/60 hover:bg-primary/10 hover:text-primary mt-auto grid h-8 w-8 place-items-center rounded-md transition-colors"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  )
}
