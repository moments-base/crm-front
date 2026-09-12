import {
  BarChart3,
  Boxes,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Inbox,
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
  href?: string;
};

export const SidebarItems: Array<SidebarItemType> = [
  {
    label: "",
    items: [
      { label: "My inbox", icon: Inbox },
      { label: "My tasks", icon: ClipboardCheck },
    ],
  },
  {
    label: "Dashboard",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Products", icon: Boxes },
      { label: "Customers", icon: Users, href: "/dashboard/customers" },
      { label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Payments",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Payments", icon: CircleDollarSign },
      { label: "Invoices", icon: FileText },
    ],
  },
];