export type CustomerFunnelStatus =
  | "POTENTIAL"
  | "INTERESTED"
  | "ACTIVE"
  | "LOYAL"
  | "LOST";

export type CustomerFunnelPriority = "HIGH" | "MEDIUM" | "LOW";

export interface CustomerFunnelResponse {
  id: string;
  teamId: string;
  customerId: string;
  customerName: string;
  customerAffiliation?: string;
  title: string;
  targetDate?: string;
  priority: CustomerFunnelPriority;
  status: CustomerFunnelStatus;
  summary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerFunnelRequest {
  customerId: string;
  title: string;
  targetDate?: string;
  priority: CustomerFunnelPriority;
  status: CustomerFunnelStatus;
  summary?: string;
}

export interface FunnelStageConfig {
  id: CustomerFunnelStatus;
  label: string;
  subLabel: string;
  color: string;
  badge: string;
  countColor: string;
}

export const FUNNEL_STAGES: FunnelStageConfig[] = [
  {
    id: "POTENTIAL",
    label: "잠재 고객",
    subLabel: "신규 유입 및 탐색 단계",
    color: "bg-slate-400/70",
    badge: "bg-white/70 text-slate-500",
    countColor: "text-slate-600",
  },
  {
    id: "INTERESTED",
    label: "관심 고객",
    subLabel: "제품 관심 및 상담 진행",
    color: "bg-violet-400/70",
    badge: "bg-white/70 text-violet-500",
    countColor: "text-violet-600",
  },
  {
    id: "ACTIVE",
    label: "활성 고객",
    subLabel: "정기 이용 및 구매 진행",
    color: "bg-blue-400/70",
    badge: "bg-white/70 text-blue-500",
    countColor: "text-blue-600",
  },
  {
    id: "LOYAL",
    label: "충성 고객",
    subLabel: "VIP 및 장기 충성 고객",
    color: "bg-emerald-400/70",
    badge: "bg-white/70 text-emerald-600",
    countColor: "text-emerald-600",
  },
];
