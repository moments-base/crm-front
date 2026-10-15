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
      { label: "홈", icon: LayoutDashboard, href: "/dashboard/home" },
    ],
  },
  {
    label: "고객 관리",
    items: [
      { label: "고객 목록", icon: Users, href: "/dashboard/customers" },
      { label: "고객 퍼널", icon: Filter, href: "/dashboard/funnels" },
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
      { label: "일정 캘린더", icon: CalendarDays, href: "/dashboard/calendar" },
    ],
  },
  {
    label: "외부 서비스",
    items: [
      { label: "Gmail 연동", icon: Mail, href: "/dashboard/mail" },
    ],
  },
];
