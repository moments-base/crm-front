import {
  Deal,
  Organization,
  Contact,
  Activity,
  Purchase,
  PipelineStage,
  StageTransition,
  CustomerStage,
  StageTransitionExtraData,
} from "@/types/crm";

export interface CrmBootstrapData {
  salesStages: PipelineStage[];
  customerStages: PipelineStage[];
  deals: Deal[];
  organizations: Organization[];
  contacts: Contact[];
  activities: Activity[];
  purchases: Purchase[];
  transitions: StageTransition[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "");
    throw new Error(`API Error ${res.status}: ${errorText || res.statusText}`);
  }

  return res.json() as Promise<T>;
}

// 1. Bootstrap CRM data
export async function fetchCrmBootstrap(): Promise<CrmBootstrapData> {
  return request<CrmBootstrapData>("/api/crm/bootstrap");
}

// 2. Reset CRM data to initial seed
export async function resetCrmDataApi(): Promise<CrmBootstrapData> {
  return request<CrmBootstrapData>("/api/crm/reset", {
    method: "POST",
  });
}

// 3. Create Deal
export async function createDealApi(payload: {
  name: string;
  orgName: string;
  industry?: string;
  stageId: string;
  expectedAmount: number;
  contactName?: string;
  contactJobTitle?: string;
  nextAction?: string;
  nextActionAt?: string;
}): Promise<Deal> {
  return request<Deal>("/api/deals", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// 4. Update Deal
export async function updateDealApi(dealId: string, updates: Partial<Deal>): Promise<Deal> {
  return request<Deal>(`/api/deals/${dealId}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

// 5. Transition Deal Stage (with automated dual funnel)
export async function transitionDealApi(
  dealId: string,
  targetStageId: string,
  extraData?: StageTransitionExtraData,
  reason?: string
): Promise<Deal> {
  return request<Deal>(`/api/deals/${dealId}/transition`, {
    method: "POST",
    body: JSON.stringify({
      targetStageId,
      reason,
      extraData,
    }),
  });
}

// 6. Update Customer Lifecycle Stage
export async function updateCustomerStageApi(
  orgId: string,
  targetCustomerStage: CustomerStage
): Promise<Organization> {
  return request<Organization>(`/api/organizations/${orgId}/stage`, {
    method: "PATCH",
    body: JSON.stringify({
      targetCustomerStage,
    }),
  });
}

// 7. Update Organization
export async function updateOrganizationApi(
  orgId: string,
  updates: Partial<Organization>
): Promise<Organization> {
  return request<Organization>(`/api/organizations/${orgId}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

// 8. Create Activity
export async function createActivityApi(activity: {
  organizationId: string;
  contactId?: string;
  dealId?: string;
  type: string;
  direction?: string;
  subject?: string;
  content?: string;
  occurredAt?: string;
  createdBy?: string;
}): Promise<Activity> {
  return request<Activity>("/api/activities", {
    method: "POST",
    body: JSON.stringify(activity),
  });
}
