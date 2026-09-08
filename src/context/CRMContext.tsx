"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  Deal,
  Organization,
  Contact,
  Employment,
  PipelineStage,
  StageTransition,
  Activity,
  Purchase,
  ViewTab,
  FilterCriteria,
  CustomerStage,
  StageTransitionExtraData,
} from "@/types/crm";
import { SALES_STAGES, CUSTOMER_STAGES } from "@/lib/mockData";
import {
  fetchCrmBootstrap,
  transitionDealApi,
  updateCustomerStageApi,
  createDealApi,
  createActivityApi,
  updateDealApi,
  updateOrganizationApi,
  resetCrmDataApi,
} from "@/lib/api";

export interface UndoState {
  dealId: string;
  fromStageId: string;
  toStageId: string;
  dealName: string;
  orgName: string;
  timestamp: number;
}

export interface PendingTransition {
  deal: Deal;
  targetStage: PipelineStage;
  isBackward: boolean;
  isSkip: boolean;
  fromStage: PipelineStage;
}

export interface CreateDealPayload {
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

interface CRMContextType {
  // 1. Data Store
  deals: Deal[];
  setDeals: React.Dispatch<React.SetStateAction<Deal[]>>;
  organizations: Organization[];
  setOrganizations: React.Dispatch<React.SetStateAction<Organization[]>>;
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  employments: Employment[];
  setEmployments: React.Dispatch<React.SetStateAction<Employment[]>>;
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  purchases: Purchase[];
  setPurchases: React.Dispatch<React.SetStateAction<Purchase[]>>;
  transitions: StageTransition[];
  setTransitions: React.Dispatch<React.SetStateAction<StageTransition[]>>;
  salesStages: PipelineStage[];
  customerStages: PipelineStage[];
  isLoading: boolean;

  // 2. Navigation & Global Filter
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  activeFilter: FilterCriteria;
  setActiveFilter: (filter: FilterCriteria) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // 3. Selection Details
  selectedOrgId: string | null;
  setSelectedOrgId: (id: string | null) => void;
  selectedDealId: string | null;
  setSelectedDealId: (id: string | null) => void;

  // 4. Modals & Undo State
  undoState: UndoState | null;
  setUndoState: (state: UndoState | null) => void;
  clearUndo: () => void;
  undoLastTransition: () => void;

  pendingTransition: PendingTransition | null;
  setPendingTransition: (pending: PendingTransition | null) => void;

  isNewDealModalOpen: boolean;
  setIsNewDealModalOpen: (open: boolean) => void;

  isCSVModalOpen: boolean;
  setIsCSVModalOpen: (open: boolean) => void;

  loyalRecommendationOrg: Organization | null;
  setLoyalRecommendationOrg: (org: Organization | null) => void;

  // 5. Backend Connection & Synchronization
  isBackendConnected: boolean | null;
  setIsBackendConnected: (connected: boolean) => void;
  refreshFromBackend: () => Promise<void>;
  resetData: () => void;

  // 6. Common Action Handlers (For modals and drawers)
  getOrgById: (id?: string) => Organization | undefined;
  getContactById: (id?: string) => Contact | undefined;
  createDeal: (payload: CreateDealPayload) => void;
  updateDeal: (dealId: string, updates: Partial<Deal>) => void;
  updateOrganization: (orgId: string, updates: Partial<Organization>) => void;
  addActivity: (
    activity: Omit<Activity, "id" | "occurredAt" | "createdBy"> & { occurredAt?: string }
  ) => void;
  requestDealTransition: (dealId: string, targetStageId: string) => void;
  executeDealTransition: (
    dealId: string,
    targetStageId: string,
    extraData?: StageTransitionExtraData,
    reason?: string
  ) => void;
  moveCustomerStage: (orgId: string, targetStageId: CustomerStage) => void;
  promoteToLoyal: (orgId: string) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export function CRMProvider({ children }: { children: React.ReactNode }) {
  // Core Entities State
  const [deals, setDeals] = useState<Deal[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [employments, setEmployments] = useState<Employment[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [transitions, setTransitions] = useState<StageTransition[]>([]);
  const [salesStages, setSalesStages] = useState<PipelineStage[]>(SALES_STAGES);
  const [customerStages, setCustomerStages] = useState<PipelineStage[]>(CUSTOMER_STAGES);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Global UI & Filter State
  const [activeTab, setActiveTab] = useState<ViewTab>("dashboard");
  const [activeFilter, setActiveFilter] = useState<FilterCriteria>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Drawer Selection
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  // Modal & Toast States
  const [undoState, setUndoState] = useState<UndoState | null>(null);
  const [pendingTransition, setPendingTransition] = useState<PendingTransition | null>(null);
  const [isNewDealModalOpen, setIsNewDealModalOpen] = useState(false);
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);
  const [loyalRecommendationOrg, setLoyalRecommendationOrg] = useState<Organization | null>(null);

  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // Auto-dismiss undo state
  useEffect(() => {
    if (undoState) {
      const timer = setTimeout(() => setUndoState(null), 7000);
      return () => clearTimeout(timer);
    }
  }, [undoState]);

  // Sync data from Spring Boot Backend
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchCrmBootstrap();
      if (data) {
        setIsBackendConnected(true);
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.customerStages?.length > 0) setCustomerStages(data.customerStages);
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

  // Reset Data via Backend API
  const resetData = useCallback(() => {
    setActiveFilter("all");
    setSearchQuery("");
    setUndoState(null);

    resetCrmDataApi()
      .then((data) => {
        setIsBackendConnected(true);
        if (!data) return;
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.customerStages?.length > 0) setCustomerStages(data.customerStages);
        if (data.deals) setDeals(data.deals);
        if (data.organizations) setOrganizations(data.organizations);
        if (data.contacts) setContacts(data.contacts);
        if (data.activities) setActivities(data.activities);
        if (data.purchases) setPurchases(data.purchases);
        if (data.transitions) setTransitions(data.transitions);
      })
      .catch((err) => {
        console.warn("Failed to reset backend data:", err);
      });
  }, []);

  // Quick lookups
  const getOrgById = useCallback(
    (id?: string) => organizations.find((o) => o.id === id),
    [organizations]
  );
  const getContactById = useCallback(
    (id?: string) => contacts.find((c) => c.id === id),
    [contacts]
  );

  // Common mutation actions for modals and drawers
  const createDeal = useCallback(
    (payload: CreateDealPayload) => {
      createDealApi(payload)
        .then(() => {
          setIsBackendConnected(true);
          refreshFromBackend();
        })
        .catch((err) => {
          console.warn("Failed to create deal:", err);
        });
      setIsNewDealModalOpen(false);
    },
    [refreshFromBackend]
  );

  const updateDeal = useCallback((dealId: string, updates: Partial<Deal>) => {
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
        console.warn("Failed to sync deal update:", err);
      });
  }, []);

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
          console.warn("Failed to sync organization update:", err);
        });
    },
    []
  );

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

      createActivityApi(newAct)
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync activity:", err);
        });
    },
    []
  );

  const requestDealTransition = useCallback(
    (dealId: string, targetStageId: string) => {
      const deal = deals.find((d) => d.id === dealId);
      if (!deal || deal.stageId === targetStageId) return;

      const fromStage = salesStages.find((s) => s.id === deal.stageId);
      const targetStage = salesStages.find((s) => s.id === targetStageId);
      if (!fromStage || !targetStage) return;

      const fromIdx = fromStage.position;
      const targetIdx = targetStage.position;
      const isBackward = targetIdx < fromIdx;
      const isSkip = targetIdx - fromIdx > 1;

      const requiresModal =
        isBackward ||
        isSkip ||
        targetStageId === "proposal" ||
        targetStageId === "negotiation" ||
        targetStageId === "won";

      if (requiresModal) {
        setPendingTransition({
          deal,
          targetStage,
          isBackward,
          isSkip,
          fromStage,
        });
      } else {
        transitionDealApi(dealId, targetStageId)
          .then(() => refreshFromBackend())
          .catch((err) => console.warn("Failed transition:", err));
      }
    },
    [deals, salesStages, refreshFromBackend]
  );

  const executeDealTransition = useCallback(
    (
      dealId: string,
      targetStageId: string,
      extraData?: StageTransitionExtraData,
      reason?: string
    ) => {
      transitionDealApi(dealId, targetStageId, extraData, reason)
        .then(() => {
          setIsBackendConnected(true);
          refreshFromBackend();
        })
        .catch((err) => console.warn("Failed transition:", err));

      setPendingTransition(null);
    },
    [refreshFromBackend]
  );

  const moveCustomerStage = useCallback(
    (orgId: string, targetStageId: CustomerStage) => {
      setOrganizations((prev) =>
        prev.map((o) =>
          o.id === orgId
            ? { ...o, customerStage: targetStageId, updatedAt: new Date().toISOString() }
            : o
        )
      );
      updateCustomerStageApi(orgId, targetStageId)
        .then(() => setIsBackendConnected(true))
        .catch((err) => console.warn("Failed stage move:", err));
    },
    []
  );

  const promoteToLoyal = useCallback((orgId: string) => {
    updateCustomerStageApi(orgId, "loyal")
      .then(() => {
        setIsBackendConnected(true);
        setOrganizations((prev) =>
          prev.map((o) =>
            o.id === orgId ? { ...o, customerStage: "loyal" } : o
          )
        );
      })
      .catch((err) => console.warn("Failed loyal promotion:", err));
    setLoyalRecommendationOrg(null);
  }, []);

  const undoLastTransition = useCallback(() => {
    if (!undoState) return;
    transitionDealApi(undoState.dealId, undoState.fromStageId)
      .then(() => refreshFromBackend())
      .catch((err) => console.warn("Failed undo:", err));
    setUndoState(null);
  }, [undoState, refreshFromBackend]);

  const clearUndo = useCallback(() => setUndoState(null), []);

  return (
    <CRMContext.Provider
      value={{
        deals,
        setDeals,
        organizations,
        setOrganizations,
        contacts,
        setContacts,
        employments,
        setEmployments,
        activities,
        setActivities,
        purchases,
        setPurchases,
        transitions,
        setTransitions,
        salesStages,
        customerStages,
        isLoading,

        activeTab,
        setActiveTab,
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,

        selectedOrgId,
        setSelectedOrgId,
        selectedDealId,
        setSelectedDealId,

        undoState,
        setUndoState,
        clearUndo,
        undoLastTransition,

        pendingTransition,
        setPendingTransition,

        isNewDealModalOpen,
        setIsNewDealModalOpen,

        isCSVModalOpen,
        setIsCSVModalOpen,

        loyalRecommendationOrg,
        setLoyalRecommendationOrg,

        isBackendConnected,
        setIsBackendConnected,
        refreshFromBackend,
        resetData,

        getOrgById,
        getContactById,
        createDeal,
        updateDeal,
        updateOrganization,
        addActivity,
        requestDealTransition,
        executeDealTransition,
        moveCustomerStage,
        promoteToLoyal,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error("useCRM must be used within a CRMProvider");
  }
  return context;
}
