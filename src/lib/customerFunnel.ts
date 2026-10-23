import type { CustomerListResponse } from "@/types/customer";
import type {
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";

const FUNNEL_STATUSES = new Set<CustomerFunnelStatus>([
  "POTENTIAL",
  "INTERESTED",
  "ACTIVE",
  "LOYAL",
  "LOST",
]);

export function isCustomerFunnelStatus(
  status: CustomerListResponse["funnelStatus"],
): status is CustomerFunnelStatus {
  return Boolean(status && FUNNEL_STATUSES.has(status as CustomerFunnelStatus));
}

export function customerToFunnel(
  customer: CustomerListResponse,
): CustomerFunnelResponse | null {
  if (!isCustomerFunnelStatus(customer.funnelStatus)) return null;

  return {
    id: customer.id,
    teamId: customer.teamId,
    customerId: customer.id,
    customerName: customer.name?.trim() || "이름 없음",
    customerAffiliation: customer.affiliation,
    customerEmail: customer.email,
    customerPhoneNumber: customer.phoneNumber,
    status: customer.funnelStatus,
    createdAt: customer.createdAt,
  };
}
