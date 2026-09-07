export type LifecycleStage = "lead" | "customer" | "former_customer";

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

export interface Organization {
  id: string;
  name: string;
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
  organizationId: string;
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
