import {
  Deal,
  Organization,
} from "@/types/crm";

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