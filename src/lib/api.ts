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
  CustomerResponse,
  CustomerCreateRequest,
  CustomerUpdateRequest,
  Customer,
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
  customers?: CustomerResponse[];
}

export interface CreateDealPayload {
  name: string;
  orgName?: string;
  companyName?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  memo?: string;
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
    // Check Spring Boot backend health via /api/customers
    await axiosClient.get("/api/customers", { timeout: 3000 });
    return true;
  } catch {
    try {
      await axiosClient.get("/api/crm/bootstrap", { timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }
}

// 1. Bootstrap CRM data (All pipelines, deals, orgs, activities, purchases, transitions)
export async function fetchCrmBootstrap(): Promise<CrmBootstrapData> {
  try {
    const res = await axiosClient.get<CrmBootstrapData>("/api/crm/bootstrap");
    return res.data;
  } catch {
    // If backend only has /api/customers implemented, load customers and return
    try {
      const customers = await getAllCustomersApi();
      return {
        salesStages: [],
        customerStages: [],
        deals: [],
        organizations: [],
        contacts: [],
        activities: [],
        purchases: [],
        transitions: [],
        customers,
      };
    } catch {
      return {
        salesStages: [],
        customerStages: [],
        deals: [],
        organizations: [],
        contacts: [],
        activities: [],
        purchases: [],
        transitions: [],
        customers: [],
      };
    }
  }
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

// 4. Backend Customer API (com.crm.back.core.customer.controller.CustomerController)
export async function getAllCustomersApi(companyName?: string): Promise<CustomerResponse[]> {
  const res = await axiosClient.get<CustomerResponse[]>("/api/customers", {
    params: companyName ? { companyName } : undefined,
  });
  return res.data;
}

export async function getCustomerByIdApi(id: string): Promise<CustomerResponse> {
  const res = await axiosClient.get<CustomerResponse>(`/api/customers/${id}`);
  return res.data;
}

export async function createCustomerApi(
  payload: CustomerCreateRequest
): Promise<CustomerResponse> {
  const res = await axiosClient.post<CustomerResponse>("/api/customers", payload);
  return res.data;
}

export async function updateCustomerApi(
  id: string,
  payload: CustomerUpdateRequest
): Promise<CustomerResponse> {
  const res = await axiosClient.put<CustomerResponse>(`/api/customers/${id}`, payload);
  return res.data;
}

export async function deleteCustomerApi(id: string): Promise<void> {
  await axiosClient.delete(`/api/customers/${id}`);
}

// 5. Legacy Organizations API (for backward compatibility)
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

// 6. Activities API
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
