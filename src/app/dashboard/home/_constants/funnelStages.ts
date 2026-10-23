import type { CustomerFunnelStatus } from "@/types/funnel";

export type DashboardFunnelStage = {
  id: CustomerFunnelStatus;
  label: string;
  color: string;
  bar: string;
};

export const DASHBOARD_FUNNEL_STAGES: DashboardFunnelStage[] = [
  {
    id: "POTENTIAL",
    label: "연락",
    color: "text-brand-deep",
    bar: "bg-brand-deep",
  },
  {
    id: "INTERESTED",
    label: "답장",
    color: "text-brand-teal",
    bar: "bg-brand-teal",
  },
  {
    id: "ACTIVE",
    label: "검토",
    color: "text-brand-cyan",
    bar: "bg-brand-cyan",
  },
  {
    id: "LOYAL",
    label: "계약",
    color: "text-brand-amber",
    bar: "bg-brand-amber",
  },
  {
    id: "LOST",
    label: "이탈",
    color: "text-brand-deep/55",
    bar: "bg-brand-deep/40",
  },
];
