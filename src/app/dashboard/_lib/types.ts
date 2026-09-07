import React from "react";
import {
  Deal,
  Organization,
  Activity,
  PipelineStage,
  StageTransition,
  FilterCriteria,
} from "@/types/crm";
import {
  TodayDashboardMetrics,
  BottleneckDiagnosis,
  StageFunnelMetric,
} from "@/lib/analytics";

export interface PriorityDealItem {
  deal: Deal;
  org?: Organization;
  dwellDays: number;
  isStagnant: boolean;
  noNextAction: boolean;
}

export interface MonthlyChartItem {
  month: string;
  value: number;
  count: number;
  active?: boolean;
}

export interface UseTodayDashboardReturn {
  todayMetrics: TodayDashboardMetrics;
  bottleneck: BottleneckDiagnosis | null;
  selectedMonth: string;
  setSelectedMonth: (m: string) => void;
  activeBarIdx: number;
  setActiveBarIdx: (idx: number) => void;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  totalPages: number;
  allPriorityDeals: PriorityDealItem[];
  priorityDeals: PriorityDealItem[];
  recentFeed: Activity[];
  chartData: MonthlyChartItem[];
  handleCardClick: (
    path: "/dashboard/sales" | "/dashboard/customers",
    filter: "stagnant_7d" | "no_next_action" | "no_contact_30d" | "repurchase_this_month"
  ) => void;
  getOrgById: (id?: string) => Organization | undefined;
  setSelectedDealId: (id: string | null) => void;
  setSelectedOrgId: (id: string | null) => void;
  setActiveFilter: (filter: FilterCriteria) => void;
  navigate: (path: string) => void;
}

export interface UseSalesKanbanReturn {
  salesStages: PipelineStage[];
  filteredDeals: Deal[];
  dragOverStageId: string | null;
  totalPipelineAmount: number;
  totalWeightedAmount: number;
  handleDragOver: (e: React.DragEvent, stageId: string) => void;
  handleDragLeave: (e: React.DragEvent, stageId: string) => void;
  handleDrop: (e: React.DragEvent, stageId: string) => void;
  setIsNewDealModalOpen: (open: boolean) => void;
}

export interface UseCustomerKanbanReturn {
  customerStages: PipelineStage[];
  filteredCustomers: Organization[];
  dragOverStageId: string | null;
  handleDragOver: (e: React.DragEvent, stageId: string) => void;
  handleDragLeave: (e: React.DragEvent, stageId: string) => void;
  handleDrop: (e: React.DragEvent, stageId: string) => void;
}

export interface UseFunnelAnalyticsReturn {
  funnelMetrics: StageFunnelMetric[];
  transitions: StageTransition[];
  deals: Deal[];
  getOrgById: (id?: string) => Organization | undefined;
  totalActiveDeals: number;
}
