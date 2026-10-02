import {
  BriefcaseBusiness,
  CalendarDays,
  Filter,
  LayoutDashboard,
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
    label: "고객 관리",
    items: [
      { label: "고객 목록", icon: Users, href: "/dashboard/customers" },
      { label: "고객 퍼널", icon: Filter, href: "/dashboard/funnels" },
    ],
  },
  {
    label: "일정 관리",
    items: [
      { label: "일정 캘린더", icon: CalendarDays, href: "/dashboard/calendar" },
    ],
  },
  {
    label: "팀 관리",
    items: [
      {
        label: "사업 정보",
        icon: BriefcaseBusiness,
        href: "/dashboard/business",
      },
    ],
  },
];
