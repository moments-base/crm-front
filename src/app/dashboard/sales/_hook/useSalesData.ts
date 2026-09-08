"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Deal,
  StageTransition,
  Purchase,
  Activity,
  Organization,
  Contact,
  PipelineStage,
} from "@/types/crm";
import { SALES_STAGES } from "@/lib/mockData";
import {
  fetchCrmBootstrap,
  createDealApi,
  updateDealApi,
} from "@/lib/api";

export interface CreateDealInput {
  name: string;
  orgName: string;
  industry?: string;
  stageId: string;
  expectedAmount: number;
  nextAction?: string;
  nextActionAt?: string;
  contactName?: string;
  contactJobTitle?: string;
}

export function useSalesData() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [salesStages, setSalesStages] = useState<PipelineStage[]>(SALES_STAGES);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [transitions, setTransitions] = useState<StageTransition[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // 1. Fetch initial data from Spring Boot Backend
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchCrmBootstrap();
      if (data) {
        setIsBackendConnected(true);
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.deals) setDeals(data.deals);
        if (data.organizations) setOrganizations(data.organizations);
        if (data.contacts) setContacts(data.contacts);
        if (data.activities) setActivities(data.activities);
        if (data.purchases) setPurchases(data.purchases);
        if (data.transitions) setTransitions(data.transitions);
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

  // 2. Lookups
  const getOrgById = useCallback(
    (id?: string) => organizations.find((o) => o.id === id),
    [organizations]
  );

  const getContactById = useCallback(
    (id?: string) => contacts.find((c) => c.id === id),
    [contacts]
  );

  // 3. Create new Deal via API
  const createDeal = useCallback(
    (payload: CreateDealInput) => {
      const now = new Date().toISOString();
      const orgId = `org-${Date.now()}`;
      const contactId = payload.contactName ? `contact-${Date.now()}` : undefined;

      const newOrg: Organization = {
        id: orgId,
        name: payload.orgName,
        industry: payload.industry || "IT/소프트웨어",
        lifecycleStage: "lead",
        healthStatus: "normal",
        ownerId: "user-1",
        ownerName: "김민우 (대표)",
        totalRevenue: 0,
        purchaseCount: 0,
        nextActionAt: payload.nextActionAt,
        createdAt: now,
        updatedAt: now,
      };
      setOrganizations((prev) => [newOrg, ...prev]);

      if (contactId && payload.contactName) {
        const newContact: Contact = {
          id: contactId,
          name: payload.contactName,
          jobTitle: payload.contactJobTitle || "담당자",
          currentOrganizationId: orgId,
          decisionRole: "champion",
          createdAt: now,
          updatedAt: now,
        };
        setContacts((prev) => [newContact, ...prev]);
      }

      const stage = salesStages.find((s) => s.id === payload.stageId) || salesStages[0];
      const newDeal: Deal = {
        id: `deal-${Date.now()}`,
        organizationId: orgId,
        primaryContactId: contactId,
        name: payload.name,
        stageId: payload.stageId,
        expectedAmount: payload.expectedAmount,
        probability: stage?.defaultProbability || 0.1,
        ownerId: "user-1",
        ownerName: "김민우 (대표)",
        nextAction: payload.nextAction,
        nextActionAt: payload.nextActionAt,
        status: "open",
        enteredCurrentStageAt: now,
        createdAt: now,
        updatedAt: now,
        version: 1,
      };
      setDeals((prev) => [newDeal, ...prev]);

      const transition: StageTransition = {
        id: `trans-${Date.now()}`,
        entityType: "deal",
        entityId: newDeal.id,
        toStageId: payload.stageId,
        changedBy: "김민우 (대표)",
        changedAt: now,
        durationInPreviousStageSeconds: 0,
        reason: "신규 리드 등록",
      };
      setTransitions((prev) => [transition, ...prev]);

      createDealApi(payload)
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync created deal with backend:", err);
        });
    },
    [salesStages]
  );

  // 4. Update Deal inline
  const updateDeal = useCallback(
    (dealId: string, updates: Partial<Deal>) => {
      setDeals((prev) =>
        prev.map((d) =>
          d.id === dealId
            ? { ...d, ...updates, updatedAt: new Date().toISOString() }
            : d
        )
      );
      updateDealApi(dealId, updates)
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync deal update with backend:", err);
        });
    },
    []
  );

  // 5. Add Activity
  const addActivity = useCallback(
    (
      activityData: Omit<Activity, "id" | "occurredAt" | "createdBy"> & {
        occurredAt?: string;
      }
    ) => {
      const newAct: Activity = {
        id: `act-${Date.now()}`,
        ...activityData,
        occurredAt: activityData.occurredAt || new Date().toISOString(),
        createdBy: "김민우 (대표)",
      };
      setActivities((prev) => [newAct, ...prev]);
    },
    []
  );

  return {
    deals,
    setDeals,
    salesStages,
    setSalesStages,
    organizations,
    setOrganizations,
    contacts,
    setContacts,
    purchases,
    setPurchases,
    activities,
    setActivities,
    transitions,
    setTransitions,
    isLoading,
    isBackendConnected,
    setIsBackendConnected,
    refreshFromBackend,
    getOrgById,
    getContactById,
    createDeal,
    updateDeal,
    addActivity,
  };
}
