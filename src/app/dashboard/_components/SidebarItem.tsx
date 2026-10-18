import {
  BriefcaseBusiness,
  CalendarDays,
  Filter,
  LayoutDashboard,
  Mail,
  Users,
} from "lucide-react";

type Icon = typeof LayoutDashboard;

export type SidebarItemType = {
  label: string;
  items: SubItemType[];
};

export type SubItemType = {
  label: string;
  icon: Icon;
  href: string;
};

export const SidebarItems: Array<SidebarItemType> = [
  {
    label: "",
    items: [
      {
        label: "홈",
        icon: LayoutDashboard,
        href: "/dashboard/home"
      },
    ],
  },
  {
    label: "고객 관리",
    items: [
      {
        label: "고객 목록",
        icon: Users,
        href: "/dashboard/customer"
      },
      {
        label: "이메일 관리",
        icon: Mail,
        href: "/dashboard/customer/mail"
      },
      {
        label: "고객 퍼널",
        icon: Filter,
        href: "/dashboard/customer/funnels"
      },
    ],
  },
  {
    label: "비즈니스 관리",
    items: [
      {
        label: "비즈니스 정보",
        icon: BriefcaseBusiness,
        href: "/dashboard/business",
      },
      {
        label: "일정 캘린더",
        icon: CalendarDays,
        href: "/dashboard/business/calendar"
      },
    ],
  },
];

export function getActiveSidebarHref(pathname: string) {
  return SidebarItems.flatMap((group) => group.items)
    .filter(
      (item) =>
        pathname === item.href || pathname.startsWith(`${item.href}/`),
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
