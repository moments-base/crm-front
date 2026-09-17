export type SaleStatus =
  | "LEAD"
  | "REVIEW"
  | "PROPOSAL_NEGOTIATION"
  | "WON";
export type SalePriority = "HIGH" | "MEDIUM" | "LOW";

export interface SaleResponse {
  id: string;
  teamId: string;
  customerId: string;
  customerName: string;
  customerAffiliation?: string;
  title: string;
  amount: number;
  currency: string;
  deadline?: string | null;
  priority: SalePriority;
  status: SaleStatus;
  summary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SaleRequest {
  customerId: string;
  title: string;
  amount: number;
  currency: string;
  deadline?: string | null;
  priority: SalePriority;
  status: SaleStatus;
  summary?: string;
}
