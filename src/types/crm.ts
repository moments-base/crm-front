export type LifecycleStage = "lead" | "customer" | "former_customer";

export type SalesStatus = "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost";

export type CustomerStage = "new" | "active" | "repeat" | "loyal";

export type HealthStatus = "normal" | "attention" | "risk" | "churned";

export type DecisionRole =
  | "decision_maker"
  | "champion"
  | "influencer"
  | "user"
  | "procurement"
  | "unknown";

export type RelationshipType =
  | "founder"
  | "executive"
  | "employee"
  | "advisor"
  | "investor";

export type DealStatus = "open" | "won" | "lost" | "on_hold";

export type ActivityType =
  | "email"
  | "call"
  | "meeting"
  | "message"
  | "note"
  | "proposal"
  | "contract";

export type PurchaseType = "first_purchase" | "repeat_purchase" | "renewal";

export interface CrmBootstrapData {
  salesStages: PipelineStage[];
  customerStages: PipelineStage[];
  deals: Deal[];
  organizations: Organization[];
  contacts: Contact[];
  activities: Activity[];
  purchases: Purchase[];
  transitions: StageTransition[];
  customers?: CustomerResponse[];
}

// ==========================================
// Backend Customer DTOs (com.crm.back.core.customer.dto)
// ==========================================
export interface CustomerListResponse {
  id: string; // UUID
  name: string;
  affiliation?: string;
  email?: string;
  phoneNumber?: string;
  createdAt: string; // LocalDateTime ISO 문자열
}

export interface CustomerResponse {
  id: string; // UUID
  companyName?: string; // 회사명 (예: "넥스트소프트")
  name: string; // 고객/담당자 이름 (예: "홍길동")
  email?: string; // 이메일 주소 (예: "gildong@nextsoft.com")
  phone?: string; // 휴대전화 번호 (예: "010-1234-5678")
  memo?: string; // 고객 특이사항 및 메모 (예: "제품 데모 시연 후 긍정적인 반응 보임")
  salesStatus?: SalesStatus; // 영업 상태
  teamId?: string; // 소속 팀 ID (UUID) (선택 사항)
  createdAt: string; // 생성일시 (ISO 8601)
  updatedAt: string; // 수정일시 (ISO 8601)
}

export interface CustomerCreateRequest {
  name: string; // 고객/담당자 이름 (필수, @NotBlank)
  companyName?: string; // 회사명
  email?: string; // 이메일 주소
  phone?: string; // 휴대전화 번호
  memo?: string; // 고객 특이사항 및 메모
  salesStatus?: SalesStatus; // 영업 상태
  teamId?: string; // 소속 팀 ID (선택 사항)
}

export interface CustomerUpdateRequest {
  name: string; // 수정할 고객 이름 (필수, @NotBlank)
  companyName?: string; // 수정할 회사명
  email?: string; // 수정할 이메일
  phone?: string; // 수정할 휴대전화 번호
  memo?: string; // 수정할 메모
  salesStatus?: SalesStatus; // 수정할 영업 상태
  teamId?: string; // 수정할 소속 팀 ID (선택 사항)
}

export interface CustomerFilterParams {
  companyName?: string; // 특정 회사명 필터링
  teamId?: string; // 특정 소속 팀 ID 필터링 (UUID)
}

export type Customer = CustomerResponse;

export interface Organization {
  id: string;
  name: string;
  companyName?: string;
  phone?: string;
  email?: string;
  memo?: string;
  website?: string;
  industry?: string;
  employeeCount?: number;

  lifecycleStage: LifecycleStage;
  customerStage?: CustomerStage;
  healthStatus?: HealthStatus;

  ownerId: string;
  ownerName: string;
  lastInboundAt?: string;
  lastOutboundAt?: string;
  lastMeetingAt?: string;
  nextActionAt?: string;

  totalRevenue: number;
  purchaseCount: number;
  lastPurchaseAt?: string;
  renewalExpectedAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  jobTitle?: string;

  currentOrganizationId?: string;
  decisionRole?: DecisionRole;

  createdAt: string;
  updatedAt: string;
}

export interface Employment {
  id: string;
  contactId: string;
  organizationId: string;

  jobTitle?: string;
  relationshipType?: RelationshipType;

  startedAt?: string;
  endedAt?: string;
  isCurrent: boolean;
}

export interface Deal {
  id: string;
  customerId?: string; // 백엔드 Customer 고유 식별자 (UUID)
  customer?: CustomerResponse; // 연계된 고객 상세 정보
  organizationId: string; // 이전 버전 호환 필드 (customerId와 동일)
  primaryContactId?: string;

  name: string;
  stageId: string;

  expectedAmount?: number;
  probability?: number;
  expectedCloseDate?: string;

  actualAmount?: number;
  closedAt?: string;

  ownerId: string;
  ownerName: string;
  nextAction?: string;
  nextActionAt?: string;

  status: DealStatus;
  lostReason?: string;

  enteredCurrentStageAt: string;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface PipelineStage {
  id: string;
  pipelineId: "sales" | "customer";
  name: string;
  position: number;
  defaultProbability?: number;
  color?: string;
  isWonStage: boolean;
  isLostStage: boolean;
  maxDaysWarning?: number;
}

export interface StageTransitionExtraData {
  expectedAmount?: number | string;
  probability?: number | string;
  expectedCloseDate?: string;
  actualAmount?: number | string;
  nextAction?: string;
  nextActionAt?: string;
  productName?: string;
  contractDate?: string;
  contractStartedAt?: string;
  contractEndedAt?: string;
  [key: string]: unknown;
}

export interface StageTransition {
  id: string;
  entityType: "deal" | "organization";
  entityId: string;

  fromStageId?: string;
  toStageId: string;

  changedBy: string;
  changedAt: string;

  durationInPreviousStageSeconds?: number;
  reason?: string;
  extraData?: StageTransitionExtraData;
}

export interface Activity {
  id: string;
  organizationId: string;
  contactId?: string;
  dealId?: string;

  type: ActivityType;
  direction?: "inbound" | "outbound";
  subject?: string;
  content?: string;

  occurredAt: string;
  createdBy: string;
}

export interface Purchase {
  id: string;
  organizationId: string;
  dealId?: string;

  productName?: string;
  amount: number;
  purchasedAt: string;

  contractStartedAt?: string;
  contractEndedAt?: string;
  renewalExpectedAt?: string;

  type: PurchaseType;
}

export type ViewTab = "dashboard" | "sales_kanban" | "customer_kanban" | "funnel_analytics";

export type FilterCriteria =
  | "all"
  | "stagnant_7d"
  | "no_next_action"
  | "no_contact_30d"
  | "repurchase_this_month";
