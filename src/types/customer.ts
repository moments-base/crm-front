import type { CustomerFunnelApiStatus } from "./funnel";

export type CustomerStage = "new" | "active" | "repeat" | "loyal";

// ==========================================
// Backend Customer DTOs (com.crm.back.core.customer.dto)
// ==========================================
export interface CustomerListResponse {
  id: string; // UUID
  teamId: string;
  teamName?: string;
  name: string | null;
  affiliation?: string;
  email?: string;
  phoneNumber?: string;
  funnelStatus?: CustomerFunnelApiStatus;
  createdAt: string; // LocalDateTime ISO 문자열
}

export interface CustomerDetailAiSummaryResponse {
  aiSummary?: string;
  aiSummaryKeyNeeds?: string;
  aiSummaryProgress?: string;
  aiSummaryNextAction?: string;
}

export interface CustomerResponse {
  id: string; // UUID
  name: string; // 고객/담당자 이름 (예: "홍길동")
  affiliation?: string; // 소속
  email?: string; // 이메일 주소 (예: "gildong@nextsoft.com")
  phoneNumber?: string; // 휴대전화 번호 (예: "010-1234-5678")
  summary?: string; // 고객 요약
  funnelStatus?: CustomerFunnelApiStatus;
  aiSummary?: CustomerDetailAiSummaryResponse | null; // AI 요약 정보
  createdAt: string; // 생성일시 (ISO 8601)
  updatedAt: string; // 수정일시 (ISO 8601)
}

export interface CustomerCreateRequest {
  name: string; // 고객/담당자 이름 (필수, @NotBlank)
  affiliation?: string; // 소속
  email?: string; // 이메일 주소
  phoneNumber?: string; // 전화번호
  summary?: string; // 고객 요약
  funnelStatus?: CustomerFunnelApiStatus;
}

export interface CustomerUpdateRequest {
  name: string; // 수정할 고객 이름 (필수, @NotBlank)
  affiliation?: string; // 수정할 소속
  email?: string; // 수정할 이메일
  phoneNumber?: string; // 수정할 전화번호
  summary?: string; // 수정할 고객 요약
  funnelStatus?: CustomerFunnelApiStatus;
}

export interface CustomerMemoResponse {
  id: string;
  customerId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerMemoRequest {
  content: string;
}

export interface CustomerFilterParams {
  companyName?: string; // 특정 회사명 필터링
  teamId?: string; // 특정 소속 팀 ID 필터링 (UUID)
}

export type Customer = CustomerResponse;
