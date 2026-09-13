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
  href: string;
};

export const SidebarItems: Array<SidebarItemType> = [
  {
    label: "",
    items: [
      { label: "Overview", icon: LayoutDashboard, href: "/dashboard/home" },
      { label: "Customers", icon: Users, href: "/dashboard/customers" },
    ],
  },
  {
    label: "Dashboard",
    items: [
      { label: "Sales", icon: Boxes, href: "/dashboard/sales" },
      { label: "Products", icon: BarChart3, href: "/dashboard/products" },
    ],
  },
];