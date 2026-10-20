import apiCaller from "@/lib/apiCaller";
import type {
  CustomerFunnelApiResponse,
  CustomerFunnelApiStatus,
  CustomerFunnelUpdateRequest,
} from "@/types/funnel";

export async function updateCustomerFunnelStatus(
  customerId: string,
  teamId: string,
  funnelStatus: CustomerFunnelApiStatus,
) {
  const encodedCustomerId = encodeURIComponent(customerId);
  const encodedTeamId = encodeURIComponent(teamId);
  const request: CustomerFunnelUpdateRequest = {
    funnelStatus,
  };

  return apiCaller.put<CustomerFunnelApiResponse, CustomerFunnelUpdateRequest>(
    `/api/customers/${encodedCustomerId}/funnel?teamId=${encodedTeamId}`,
    request,
  );
}
