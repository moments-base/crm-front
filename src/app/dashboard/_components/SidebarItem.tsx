import {
  BarChart3,
  Filter,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Reply,
  Send,
  Users,
} from "lucide-react";

type Icon = typeof LayoutDashboard;

export type SidebarItemType = {
  label: string;
  items: SidebarNavigationItem[];
};

export type SubItemType = {
  label: string;
  icon: Icon;
  href: string;
};

export type SidebarNavigationItem =
  | SubItemType
  | {
      label: string;
      icon: Icon;
      href: string;
      items: SubItemType[];
    };

export const SidebarItems: Array<SidebarItemType> = [
  {
    label: "",
    items: [
      {
        label: "오늘 할 일",
        icon: LayoutDashboard,
        href: "/dashboard/home",
      },
      {
        label: "이메일",
        icon: Mail,
        href: "/dashboard/mail/pending",
        items: [
          { label: "답장 필요", icon: Reply, href: "/dashboard/mail/pending" },
          {
            label: "개별 대화",
            icon: MessageSquare,
            href: "/dashboard/mail/individual",
          },
          { label: "캠페인", icon: Send, href: "/dashboard/mail/campaigns" },
        ],
      },
      {
        label: "성과 분석",
        icon: BarChart3,
        href: "/dashboard/analytics",
      },
    ],
  },
  {
    label: "고객 관리",
    items: [
      {
        label: "고객 목록",
        icon: Users,
        href: "/dashboard/customer",
      },
      {
        label: "관계 단계",
        icon: Filter,
        href: "/dashboard/customer/funnels",
      },
    ],
  },
];

export function getActiveSidebarHref(pathname: string) {
  return SidebarItems.flatMap((group) =>
    group.items.flatMap((item) => ("items" in item ? item.items : [item])),
  )
    .filter(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
