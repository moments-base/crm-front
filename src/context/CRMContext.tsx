"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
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
import {
  SALES_STAGES,
  CUSTOMER_STAGES,
  INITIAL_DEALS,
  INITIAL_ORGANIZATIONS,
  INITIAL_CONTACTS,
  INITIAL_EMPLOYMENTS,
  INITIAL_TRANSITIONS,
  INITIAL_ACTIVITIES,
  INITIAL_PURCHASES,
} from "@/lib/mockData";
import {
  calculateFunnelMetrics,
  calculateTodayMetrics,
  checkLoyalEligibility,
  getDaysSince,
  getDaysUntil,
  StageFunnelMetric,
  BottleneckDiagnosis,
  TodayDashboardMetrics,
} from "@/lib/analytics";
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

interface CRMContextType {
  deals: Deal[];
  organizations: Organization[];
  contacts: Contact[];
  employments: Employment[];
  activities: Activity[];
  purchases: Purchase[];
  transitions: StageTransition[];
  salesStages: PipelineStage[];
  customerStages: PipelineStage[];

  // Navigation & Filtering
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  activeFilter: FilterCriteria;
  setActiveFilter: (filter: FilterCriteria) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Selected details
  selectedOrgId: string | null;
  setSelectedOrgId: (id: string | null) => void;
  selectedDealId: string | null;
  setSelectedDealId: (id: string | null) => void;

  // Modals & Undo
  undoState: UndoState | null;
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

  // Actions
  requestDealTransition: (dealId: string, targetStageId: string) => void;
  executeDealTransition: (
    dealId: string,
    targetStageId: string,
    extraData?: StageTransitionExtraData,
    reason?: string
  ) => void;
  moveCustomerStage: (orgId: string, targetStageId: CustomerStage) => void;
  updateDeal: (dealId: string, updates: Partial<Deal>) => void;
  updateOrganization: (orgId: string, updates: Partial<Organization>) => void;
  addActivity: (
    activity: Omit<Activity, "id" | "occurredAt" | "createdBy"> & { occurredAt?: string }
  ) => void;
  createDeal: (payload: {
    name: string;
    orgName: string;
    industry?: string;
    stageId: string;
    expectedAmount: number;
    nextAction?: string;
    nextActionAt?: string;
    contactName?: string;
    contactJobTitle?: string;
  }) => void;
  promoteToLoyal: (orgId: string) => void;
  resetData: () => void;

  // Derived Analytics
  funnelMetrics: StageFunnelMetric[];
  bottleneck: BottleneckDiagnosis | null;
  todayMetrics: TodayDashboardMetrics;
  getOrgById: (id?: string) => Organization | undefined;
  getContactById: (id?: string) => Contact | undefined;
  // Backend connection status & refresh
  isBackendConnected: boolean | null;
  refreshFromBackend: () => Promise<void>;

  filteredDeals: Deal[];
  filteredCustomers: Organization[];
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export function CRMProvider({ children }: { children: React.ReactNode }) {
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [organizations, setOrganizations] = useState<Organization[]>(INITIAL_ORGANIZATIONS);
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [employments, setEmployments] = useState<Employment[]>(INITIAL_EMPLOYMENTS);
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);
  const [purchases, setPurchases] = useState<Purchase[]>(INITIAL_PURCHASES);
  const [transitions, setTransitions] = useState<StageTransition[]>(INITIAL_TRANSITIONS);

  const [activeTab, setActiveTab] = useState<ViewTab>("dashboard");
  const [activeFilter, setActiveFilter] = useState<FilterCriteria>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  const [undoState, setUndoState] = useState<UndoState | null>(null);
  const [pendingTransition, setPendingTransition] = useState<PendingTransition | null>(null);
  const [isNewDealModalOpen, setIsNewDealModalOpen] = useState(false);
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);
  const [loyalRecommendationOrg, setLoyalRecommendationOrg] = useState<Organization | null>(null);

  // Auto-dismiss undo state after 7 seconds
  useEffect(() => {
    if (undoState) {
      const timer = setTimeout(() => {
        setUndoState(null);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [undoState]);

  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // Sync CRM data from Spring Boot Backend via Axios
  const refreshFromBackend = useCallback(async () => {
    try {
      const data = await fetchCrmBootstrap();
      if (data) {
        setIsBackendConnected(true);
        if (data.deals?.length > 0) setDeals(data.deals);
        if (data.organizations?.length > 0) setOrganizations(data.organizations);
        if (data.contacts?.length > 0) setContacts(data.contacts);
        if (data.activities?.length > 0) setActivities(data.activities);
        if (data.purchases?.length > 0) setPurchases(data.purchases);
        if (data.transitions?.length > 0) setTransitions(data.transitions);
      }
    } catch (err) {
      console.info("Backend offline or unreachable, falling back to local state:", err);
      setIsBackendConnected(false);
    }
  }, []);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  // Derived lookups
  const getOrgById = useCallback(
    (id?: string) => organizations.find((o) => o.id === id),
    [organizations]
  );
  const getContactById = useCallback(
    (id?: string) => contacts.find((c) => c.id === id),
    [contacts]
  );

  // Compute analytics
  const { metrics: funnelMetrics, bottleneck } = useMemo(() => {
    return calculateFunnelMetrics(deals, transitions, SALES_STAGES);
  }, [deals, transitions]);

  const todayMetrics = useMemo(() => {
    return calculateTodayMetrics(deals, organizations);
  }, [deals, organizations]);

  // Request Deal Transition with rule validation
  const requestDealTransition = (dealId: string, targetStageId: string) => {
    const deal = deals.find((d) => d.id === dealId);
    if (!deal || deal.stageId === targetStageId) return;

    const fromStage = SALES_STAGES.find((s) => s.id === deal.stageId);
    const targetStage = SALES_STAGES.find((s) => s.id === targetStageId);
    if (!fromStage || !targetStage) return;

    const fromIdx = fromStage.position;
    const targetIdx = targetStage.position;

    const isBackward = targetIdx < fromIdx;
    const isSkip = targetIdx - fromIdx > 1;

    // Conditions requiring modal:
    // 1. Moving backward -> asks for reason
    // 2. Skipping stages -> asks for confirmation
    // 3. Proposal -> needs expected amount & next action
    // 4. Negotiation -> needs close date & probability
    // 5. Won (First Purchase) -> needs contract details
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
      // Simple zero-friction move (e.g. lead -> contact)
      executeDealTransition(dealId, targetStageId);
    }
  };

  // Execute transition and log history
  const executeDealTransition = (
    dealId: string,
    targetStageId: string,
    extraData?: StageTransitionExtraData,
    reason?: string
  ) => {
    const deal = deals.find((d) => d.id === dealId);
    if (!deal) return;

    const fromStageId = deal.stageId;
    const toStage = SALES_STAGES.find((s) => s.id === targetStageId);
    const org = getOrgById(deal.organizationId);

    const now = new Date().toISOString();
    const prevEntered = new Date(deal.enteredCurrentStageAt).getTime();
    const durationSeconds = Math.max(0, Math.floor((Date.now() - prevEntered) / 1000));

    // 1. Create Transition Record
    const newTransition: StageTransition = {
      id: `trans-${Date.now()}`,
      entityType: "deal",
      entityId: deal.id,
      fromStageId,
      toStageId: targetStageId,
      changedBy: "김민우 (대표)",
      changedAt: now,
      durationInPreviousStageSeconds: durationSeconds,
      reason,
      extraData,
    };

    setTransitions((prev) => [newTransition, ...prev]);

    // 2. Update Deal
    const isWon = targetStageId === "won";
    const updatedDeal: Deal = {
      ...deal,
      stageId: targetStageId,
      status: isWon ? "won" : deal.status,
      enteredCurrentStageAt: now,
      updatedAt: now,
      version: deal.version + 1,
      expectedAmount:
        extraData?.expectedAmount !== undefined
          ? Number(extraData.expectedAmount)
          : deal.expectedAmount,
      probability:
        extraData?.probability !== undefined
          ? Number(extraData.probability)
          : toStage?.defaultProbability ?? deal.probability,
      expectedCloseDate: extraData?.expectedCloseDate || deal.expectedCloseDate,
      actualAmount: isWon ? (extraData?.actualAmount ? Number(extraData.actualAmount) : deal.expectedAmount) : deal.actualAmount,
      closedAt: isWon ? now : deal.closedAt,
      nextAction: extraData?.nextAction !== undefined ? extraData.nextAction : deal.nextAction,
      nextActionAt: extraData?.nextActionAt !== undefined ? extraData.nextActionAt : deal.nextActionAt,
    };

    setDeals((prev) => prev.map((d) => (d.id === dealId ? updatedDeal : d)));

    // 3. Automated Dual Funnel Handling: If Won (First Purchase), promote Organization to Customer!
    if (isWon && org) {
      const contractAmount = extraData?.actualAmount
        ? Number(extraData.actualAmount)
        : deal.expectedAmount || 20000000;
      const productName = extraData?.productName || "엔터프라이즈 솔루션 라이선스";

      // Create purchase record
      const newPurchase: Purchase = {
        id: `pur-${Date.now()}`,
        organizationId: org.id,
        dealId: deal.id,
        productName,
        amount: contractAmount,
        purchasedAt: extraData?.contractDate || now,
        contractStartedAt: extraData?.contractStartedAt || now,
        contractEndedAt: extraData?.contractEndedAt,
        renewalExpectedAt: extraData?.contractEndedAt,
        type: "first_purchase",
      };
      setPurchases((prev) => [newPurchase, ...prev]);

      // Promote Organization to customer pipeline
      setOrganizations((prev) =>
        prev.map((o) =>
          o.id === org.id
            ? {
                ...o,
                lifecycleStage: "customer",
                customerStage: "new",
                healthStatus: "normal",
                totalRevenue: o.totalRevenue + contractAmount,
                purchaseCount: o.purchaseCount + 1,
                lastPurchaseAt: now,
                renewalExpectedAt: extraData?.contractEndedAt,
                updatedAt: now,
              }
            : o
        )
      );

      // Add Onboarding Activity
      const onboardingActivity: Activity = {
        id: `act-${Date.now()}`,
        organizationId: org.id,
        dealId: deal.id,
        type: "contract",
        direction: "outbound",
        subject: `첫 구매 계약 체결 완료 (${productName})`,
        content: `실제 계약금액 ${contractAmount.toLocaleString()}원. 고객 퍼널 '신규 고객'으로 자동 전환되어 온보딩 프로세스가 시작되었습니다.`,
        occurredAt: now,
        createdBy: "시스템 자동 연계",
      };
      setActivities((prev) => [onboardingActivity, ...prev]);
    }

    // 4. Set Undo Toast if not won (won is permanent milestone with created purchase)
    if (!isWon) {
      setUndoState({
        dealId: deal.id,
        fromStageId,
        toStageId: targetStageId,
        dealName: deal.name,
        orgName: org?.name || "고객사",
        timestamp: Date.now(),
      });
    } else {
      setUndoState(null);
    }

    // Close pending modal
    setPendingTransition(null);

    // Sync transition with Spring Boot Backend via Axios
    transitionDealApi(dealId, targetStageId, extraData, reason)
      .then(() => setIsBackendConnected(true))
      .catch((err) => {
        console.warn("Failed to sync transition with backend, keeping local state:", err);
      });
  };

  // Move Customer across Customer Stages
  const moveCustomerStage = (orgId: string, targetStageId: CustomerStage) => {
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
  };

  // Promote to Loyal Customer
  const promoteToLoyal = (orgId: string) => {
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
  };

  // Undo last transition
  const undoLastTransition = () => {
    if (!undoState) return;
    const { dealId, fromStageId } = undoState;
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? {
              ...d,
              stageId: fromStageId,
              enteredCurrentStageAt: new Date().toISOString(),
              version: d.version + 1,
            }
          : d
      )
    );

    // Remove the latest transition
    setTransitions((prev) => prev.filter((t, idx) => idx !== 0));
    setUndoState(null);
  };

  const clearUndo = () => setUndoState(null);

  // Update Deal details inline
  const updateDeal = (dealId: string, updates: Partial<Deal>) => {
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
  };

  // Update Organization details
  const updateOrganization = (orgId: string, updates: Partial<Organization>) => {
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
  };

  // Add an Activity to a customer/deal
  const addActivity = (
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

    // Update org last interaction dates
    setOrganizations((prev) =>
      prev.map((o) => {
        if (o.id === activityData.organizationId) {
          const now = new Date().toISOString();
          const updates: Partial<Organization> = { updatedAt: now };
          if (activityData.direction === "inbound") updates.lastInboundAt = now;
          if (activityData.direction === "outbound") updates.lastOutboundAt = now;
          if (activityData.type === "meeting") updates.lastMeetingAt = now;
          return { ...o, ...updates };
        }
        return o;
      })
    );

    createActivityApi(newAct)
      .then(() => setIsBackendConnected(true))
      .catch((err) => {
        console.warn("Failed to sync activity with backend:", err);
      });
  };

  // Create new Deal & optionally Organization/Contact
  const createDeal = (payload: {
    name: string;
    orgName: string;
    industry?: string;
    stageId: string;
    expectedAmount: number;
    nextAction?: string;
    nextActionAt?: string;
    contactName?: string;
    contactJobTitle?: string;
  }) => {
    const now = new Date().toISOString();
    const orgId = `org-${Date.now()}`;
    const contactId = payload.contactName ? `contact-${Date.now()}` : undefined;

    // 1. Create Organization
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

    // 2. Create Contact if provided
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

    // 3. Create Deal
    const stage = SALES_STAGES.find((s) => s.id === payload.stageId) || SALES_STAGES[0];
    const newDeal: Deal = {
      id: `deal-${Date.now()}`,
      organizationId: orgId,
      primaryContactId: contactId,
      name: payload.name,
      stageId: payload.stageId,
      expectedAmount: payload.expectedAmount,
      probability: stage.defaultProbability || 0.1,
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

    // 4. Initial Transition event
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

    setIsNewDealModalOpen(false);

    // Sync with Spring Boot Backend via Axios
    createDealApi(payload)
      .then(() => setIsBackendConnected(true))
      .catch((err) => {
        console.warn("Failed to sync created deal with backend:", err);
      });
  };

  // Reset to initial mock dataset
  const resetData = () => {
    setDeals(INITIAL_DEALS);
    setOrganizations(INITIAL_ORGANIZATIONS);
    setContacts(INITIAL_CONTACTS);
    setEmployments(INITIAL_EMPLOYMENTS);
    setActivities(INITIAL_ACTIVITIES);
    setPurchases(INITIAL_PURCHASES);
    setTransitions(INITIAL_TRANSITIONS);
    setActiveFilter("all");
    setSearchQuery("");
    setUndoState(null);

    resetCrmDataApi()
      .then((data) => {
        setIsBackendConnected(true);
        if (!data) return;
        if (data.deals?.length > 0) setDeals(data.deals);
        if (data.organizations?.length > 0) setOrganizations(data.organizations);
        if (data.contacts?.length > 0) setContacts(data.contacts);
        if (data.activities?.length > 0) setActivities(data.activities);
        if (data.purchases?.length > 0) setPurchases(data.purchases);
        if (data.transitions?.length > 0) setTransitions(data.transitions);
      })
      .catch((err) => {
        console.warn("Failed to reset backend database, reset locally:", err);
      });
  };

  // Filtered Deals based on activeFilter & searchQuery
  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const org = getOrgById(deal.organizationId);
      const matchesSearch =
        !searchQuery ||
        deal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org?.name.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeFilter === "all") return true;
      if (activeFilter === "stagnant_7d") {
        return getDaysSince(deal.enteredCurrentStageAt) >= 7;
      }
      if (activeFilter === "no_next_action") {
        return !deal.nextAction || deal.nextAction.trim() === "";
      }
      return true;
    });
  }, [deals, getOrgById, activeFilter, searchQuery]);

  // Filtered Customers based on activeFilter & searchQuery
  const filteredCustomers = useMemo(() => {
    const customers = organizations.filter((o) => o.lifecycleStage === "customer");
    return customers.filter((org) => {
      const matchesSearch =
        !searchQuery || org.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      if (activeFilter === "all") return true;
      if (activeFilter === "no_contact_30d") {
        const last = org.lastOutboundAt || org.lastInboundAt || org.lastMeetingAt;
        return !last || getDaysSince(last) >= 30;
      }
      if (activeFilter === "repurchase_this_month") {
        if (!org.renewalExpectedAt) return false;
        const diffDays = getDaysUntil(org.renewalExpectedAt);
        return diffDays >= -5 && diffDays <= 35;
      }
      return true;
    });
  }, [organizations, activeFilter, searchQuery]);

  return (
    <CRMContext.Provider
      value={{
        deals,
        organizations,
        contacts,
        employments,
        activities,
        purchases,
        transitions,
        salesStages: SALES_STAGES,
        customerStages: CUSTOMER_STAGES,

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

        requestDealTransition,
        executeDealTransition,
        moveCustomerStage,
        updateDeal,
        updateOrganization,
        addActivity,
        createDeal,
        promoteToLoyal,
        resetData,

        funnelMetrics,
        bottleneck,
        todayMetrics,
        getOrgById,
        getContactById,
        isBackendConnected,
        refreshFromBackend,
        filteredDeals,
        filteredCustomers,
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
