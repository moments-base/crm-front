"use client";

import { useState, useEffect, useCallback } from "react";
import { CustomerStage, Organization, PipelineStage, Deal, Contact, Activity, Purchase } from "@/types/crm";
import { CUSTOMER_STAGES } from "@/lib/mockData";
import { fetchCrmBootstrap, updateCustomerStageApi, updateOrganizationApi } from "@/lib/api";
import { checkLoyalEligibility } from "@/lib/analytics";

export function useCustomerData() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [customerStages, setCustomerStages] = useState<PipelineStage[]>(CUSTOMER_STAGES);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);
  const [loyalRecommendationOrg, setLoyalRecommendationOrg] = useState<Organization | null>(null);

  // Fetch initial data directly from Spring Boot Backend
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchCrmBootstrap();
      if (data) {
        setIsBackendConnected(true);
        if (data.customerStages?.length > 0) setCustomerStages(data.customerStages);
        if (data.organizations) setOrganizations(data.organizations);
        if (data.deals) setDeals(data.deals);
        if (data.contacts) setContacts(data.contacts);
        if (data.activities) setActivities(data.activities);
        if (data.purchases) setPurchases(data.purchases);
      }
    } catch (err) {
      console.info("Backend unreachable:", err);
      setIsBackendConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  // Move Customer across Customer Stages
  const moveCustomerStage = useCallback(
    (orgId: string, targetStageId: CustomerStage) => {
      setOrganizations((prev) =>
        prev.map((o) => {
          if (o.id === orgId) {
            const updated = {
              ...o,
              customerStage: targetStageId,
              updatedAt: new Date().toISOString(),
            };
            // Check for loyal eligibility
            if (targetStageId === "repeat" && checkLoyalEligibility(updated)) {
              setLoyalRecommendationOrg(updated);
            }
            return updated;
          }
          return o;
        })
      );

      // Sync with Spring Boot Backend via Axios
      updateCustomerStageApi(orgId, targetStageId)
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync customer stage with backend:", err);
        });
    },
    []
  );

  // Promote to Loyal Customer
  const promoteToLoyal = useCallback(
    (orgId: string) => {
      setOrganizations((prev) =>
        prev.map((o) =>
          o.id === orgId
            ? {
                ...o,
                customerStage: "loyal",
                updatedAt: new Date().toISOString(),
              }
            : o
        )
      );
      setLoyalRecommendationOrg(null);

      updateCustomerStageApi(orgId, "loyal")
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync loyal promotion with backend:", err);
        });
    },
    []
  );

  // Update Organization details
  const updateOrganization = useCallback(
    (orgId: string, updates: Partial<Organization>) => {
      setOrganizations((prev) =>
        prev.map((o) =>
          o.id === orgId
            ? { ...o, ...updates, updatedAt: new Date().toISOString() }
            : o
        )
      );
      updateOrganizationApi(orgId, updates)
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync organization update with backend:", err);
        });
    },
    []
  );

  return {
    organizations,
    setOrganizations,
    customerStages,
    setCustomerStages,
    deals,
    contacts,
    activities,
    purchases,
    isLoading,
    isBackendConnected,
    loyalRecommendationOrg,
    setLoyalRecommendationOrg,
    moveCustomerStage,
    promoteToLoyal,
    updateOrganization,
    refreshFromBackend,
  };
}
