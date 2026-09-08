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
import axiosClient from "./axiosClient";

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

export interface CreateDealPayload {
  name: string;
  orgName: string;
  industry?: string;
  stageId: string;
  expectedAmount: number;
  contactName?: string;
  contactJobTitle?: string;
  nextAction?: string;
  nextActionAt?: string;
}

export interface CreateActivityPayload {
  organizationId: string;
  contactId?: string;
  dealId?: string;
  type: string;
  direction?: string;
  subject?: string;
  content?: string;
  occurredAt?: string;
  createdBy?: string;
}

// 0. Health check
export async function checkBackendHealth(): Promise<boolean> {
  try {
    await axiosClient.get("/api/crm/bootstrap", { timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

// 1. Bootstrap CRM data (All pipelines, deals, orgs, activities, purchases, transitions)
export async function fetchCrmBootstrap(): Promise<CrmBootstrapData> {
  const res = await axiosClient.get<CrmBootstrapData>("/api/crm/bootstrap");
  return res.data;
}

// 2. Reset CRM data to initial seed in H2 DB
export async function resetCrmDataApi(): Promise<CrmBootstrapData> {
  const res = await axiosClient.post<CrmBootstrapData>("/api/crm/reset");
  return res.data;
}

// 3. Deals API
export async function getAllDealsApi(): Promise<Deal[]> {
  const res = await axiosClient.get<Deal[]>("/api/deals");
  return res.data;
}

export async function getDealByIdApi(dealId: string): Promise<Deal> {
  const res = await axiosClient.get<Deal>(`/api/deals/${dealId}`);
  return res.data;
}

export async function createDealApi(payload: CreateDealPayload): Promise<Deal> {
  const res = await axiosClient.post<Deal>("/api/deals", payload);
  return res.data;
}

export async function updateDealApi(dealId: string, updates: Partial<Deal>): Promise<Deal> {
  const res = await axiosClient.patch<Deal>(`/api/deals/${dealId}`, updates);
  return res.data;
}

export async function transitionDealApi(
  dealId: string,
  targetStageId: string,
  extraData?: StageTransitionExtraData,
  reason?: string
): Promise<Deal> {
  const res = await axiosClient.post<Deal>(`/api/deals/${dealId}/transition`, {
    targetStageId,
    reason,
    extraData,
  });
  return res.data;
}

// 4. Organizations / Customers API
export async function getAllOrganizationsApi(): Promise<Organization[]> {
  const res = await axiosClient.get<Organization[]>("/api/organizations");
  return res.data;
}

export async function getOrganizationByIdApi(orgId: string): Promise<Organization> {
  const res = await axiosClient.get<Organization>(`/api/organizations/${orgId}`);
  return res.data;
}

export async function updateCustomerStageApi(
  orgId: string,
  targetCustomerStage: CustomerStage
): Promise<Organization> {
  const res = await axiosClient.patch<Organization>(`/api/organizations/${orgId}/stage`, {
    targetCustomerStage,
  });
  return res.data;
}

export async function updateOrganizationApi(
  orgId: string,
  updates: Partial<Organization>
): Promise<Organization> {
  const res = await axiosClient.patch<Organization>(`/api/organizations/${orgId}`, updates);
  return res.data;
}

// 5. Activities API
export async function getAllActivitiesApi(organizationId?: string): Promise<Activity[]> {
  const res = await axiosClient.get<Activity[]>("/api/activities", {
    params: organizationId ? { organizationId } : undefined,
  });
  return res.data;
}

export async function createActivityApi(activity: CreateActivityPayload): Promise<Activity> {
  const res = await axiosClient.post<Activity>("/api/activities", activity);
  return res.data;
}
