// ==========================================
// Backend Calendar DTOs (com.crm.back.core.calender.dto)
// ==========================================

export interface CalenderCustomerInfo {
  customerId: string; // UUID
  customerName: string;
}

export interface CalenderBasicInfo {
  time: string; // LocalDateTime ISO string: e.g. "2026-10-01T10:00:00"
  endTime?: string | null; // LocalDateTime ISO string: e.g. "2026-10-01T11:00:00"
  title: string;
  content: string;
  active: boolean;
}

export interface CalenderAiInfo {
  summary?: string | null;
  objectives?: string | null;
  customerStatus?: string | null;
}

export interface CalenderResponse {
  id: string; // UUID
  teamId: string; // UUID
  customerInfo?: CalenderCustomerInfo | null;
  basicInfo: CalenderBasicInfo;
  aiInfo?: CalenderAiInfo | null;
  createdAt: string; // LocalDateTime
  updatedAt: string; // LocalDateTime
}

export interface CalenderCreateRequest {
  time: string; // LocalDateTime e.g. "2026-10-01T10:00:00"
  endTime?: string | null;
  customerId?: string | null;
  title: string;
  content: string;
}

export interface CalenderUpdateRequest {
  time: string;
  endTime?: string | null;
  customerId?: string | null;
  title: string;
  content: string;
}

export interface CalenderUpdateAiDataRequest {
  aiSummary?: string;
  aiObjectives?: string;
  aiCustomerStatus?: string;
}
