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
  CustomerResponse,
  CustomerCreateRequest,
  CustomerUpdateRequest,
  CrmBootstrapData,
} from "@/types/crm";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import { SALES_STAGES } from "@/app/dashboard/sales/_hook/useSalesData";
import { apiCaller } from "@/lib/apiCaller";

export const CUSTOMER_STAGES: PipelineStage[] = [
  {
    id: "new",
    pipelineId: "customer",
    name: "신규 고객",
    position: 0,
    color: "#38bdf8", // light blue
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "active",
    pipelineId: "customer",
    name: "이용 중",
    position: 1,
    color: "#10b981", // emerald
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "repeat",
    pipelineId: "customer",
    name: "반복 고객",
    position: 2,
    color: "#8b5cf6", // purple
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "loyal",
    pipelineId: "customer",
    name: "충성 고객",
    position: 3,
    color: "#ec4899", // pink
    isWonStage: false,
    isLostStage: false,
  },
];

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
  customerName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  memo?: string;
  orgName?: string;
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
  customers: CustomerResponse[];
  setCustomers: React.Dispatch<React.SetStateAction<CustomerResponse[]>>;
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

  isCustomerCreateModalOpen: boolean;
  setIsCustomerCreateModalOpen: (open: boolean) => void;

  editingCustomer: CustomerResponse | null;
  setEditingCustomer: (customer: CustomerResponse | null) => void;

  loyalRecommendationOrg: Organization | null;
  setLoyalRecommendationOrg: (org: Organization | null) => void;

  // 5. Backend Connection & Synchronization
  isBackendConnected: boolean | null;
  setIsBackendConnected: (connected: boolean) => void;
  refreshFromBackend: () => Promise<void>;
  fetchCustomers: (companyName?: string) => Promise<void>;
  resetData: () => void;

  // 6. Common Action Handlers (For modals and drawers)
  getCustomerById: (id?: string) => CustomerResponse | undefined;
  getOrgById: (id?: string) => Organization | undefined;
  getContactById: (id?: string) => Contact | undefined;
  createCustomer: (payload: CustomerCreateRequest) => Promise<CustomerResponse>;
  createDeal: (payload: CreateDealPayload) => void;
  updateDeal: (dealId: string, updates: Partial<Deal>) => void;
  updateCustomer: (id: string, payload: CustomerUpdateRequest) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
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
  const [customers, setCustomers] = useState<CustomerResponse[]>(INITIAL_CUSTOMERS);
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
  const [isCustomerCreateModalOpen, setIsCustomerCreateModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CustomerResponse | null>(null);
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

      // 1. Spring Boot Customer Controller (/api/customers) 연결
      try {
        const backendCustomers = await apiCaller.get<CustomerResponse[]>({ url: "/api/customers" });
        if (backendCustomers) {
          setCustomers(backendCustomers);
          setIsBackendConnected(true);
        }
      } catch (err) {
        console.info("Spring Boot Customer API unreachable yet:", err);
      }

      // 2. 전체 CRM bootstrap 데이터 조회
      const data = await apiCaller.get<CrmBootstrapData>({ url: "/api/crm/bootstrap" });
      if (data) {
        setIsBackendConnected(true);
        if (data.customers && data.customers.length > 0) setCustomers(data.customers);
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.customerStages?.length > 0) setCustomerStages(data.customerStages);
        if (data.deals?.length > 0) setDeals(data.deals);
        if (data.organizations?.length > 0) setOrganizations(data.organizations);
        if (data.contacts?.length > 0) setContacts(data.contacts);
        if (data.activities?.length > 0) setActivities(data.activities);
        if (data.purchases?.length > 0) setPurchases(data.purchases);
        if (data.transitions?.length > 0) setTransitions(data.transitions);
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

    apiCaller
      .post<CrmBootstrapData>({ url: "/api/crm/reset" })
      .then((data) => {
        setIsBackendConnected(true);
        if (!data) return;
        if (data.customers && data.customers.length > 0) setCustomers(data.customers);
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
  const getCustomerById = useCallback(
    (id?: string) => customers.find((c) => c.id === id),
    [customers]
  );

  const getOrgById = useCallback(
    (id?: string) => {
      if (!id) return undefined;
      const org = organizations.find((o) => o.id === id);
      if (org) return org;
      const customer = customers.find((c) => c.id === id);
      if (customer) {
        return {
          id: customer.id,
          name: customer.companyName || customer.name,
          companyName: customer.companyName,
          email: customer.email,
          phone: customer.phone,
          memo: customer.memo,
          lifecycleStage: "customer" as const,
          ownerId: "user-1",
          ownerName: "김민우 (대표)",
          totalRevenue: 0,
          purchaseCount: 0,
          createdAt: customer.createdAt,
          updatedAt: customer.updatedAt,
        };
      }
      return undefined;
    },
    [organizations, customers]
  );

  const getContactById = useCallback(
    (id?: string) => {
      if (!id) return undefined;
      const contact = contacts.find((c) => c.id === id);
      if (contact) return contact;
      const customer = customers.find((c) => c.id === id);
      if (customer) {
        return {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          jobTitle: "담당자",
          currentOrganizationId: customer.id,
          createdAt: customer.createdAt,
          updatedAt: customer.updatedAt,
        };
      }
      return undefined;
    },
    [contacts, customers]
  );

  // Common mutation actions for modals and drawers
  const createDeal = useCallback(
    (payload: CreateDealPayload) => {
      const cName = payload.customerName || payload.contactName || payload.name || "담당자";
      const compName = payload.companyName || payload.orgName || "(주)신규고객사";
      const custId = `cust-${Date.now()}`;

      const newCustomer: CustomerResponse = {
        id: custId,
        name: cName,
        companyName: compName,
        email: payload.email,
        phone: payload.phone,
        memo: payload.memo,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCustomers((prev) => [newCustomer, ...prev]);

      apiCaller
        .post<CustomerResponse>(
          { url: "/api/customers" },
          {
            data: {
              name: cName,
              companyName: compName,
              email: payload.email,
              phone: payload.phone,
              memo: payload.memo,
            },
          }
        )
        .then((saved) => {
          setIsBackendConnected(true);
          if (saved) {
            setCustomers((prev) => prev.map((c) => (c.id === custId ? saved : c)));
          }
        })
        .catch((err) => {
          console.warn("Failed to create customer in backend:", err);
        });

      apiCaller
        .post<Deal>({ url: "/api/deals" }, { data: payload })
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

  const fetchCustomers = useCallback(async (companyName?: string) => {
    try {
      setIsLoading(true);
      const data = await apiCaller.get<CustomerResponse[]>({
        url: "/api/customers",
        params: companyName ? { companyName } : undefined,
      });
      setCustomers(data || []);
      setIsBackendConnected(true);
    } catch (err) {
      console.warn("Failed to fetch customers:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createCustomer = useCallback(
    async (payload: CustomerCreateRequest): Promise<CustomerResponse> => {
      const created = await apiCaller.post<CustomerResponse>(
        { url: "/api/customers" },
        { data: payload }
      );
      setCustomers((prev) => [created, ...prev.filter((c) => c.id !== created.id)]);
      setIsBackendConnected(true);
      return created;
    },
    []
  );

  const updateCustomer = useCallback(
    async (id: string, payload: CustomerUpdateRequest) => {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                name: payload.name,
                companyName: payload.companyName,
                email: payload.email,
                phone: payload.phone,
                memo: payload.memo,
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      try {
        const updated = await apiCaller.put<CustomerResponse>(
          { url: `/api/customers/${id}` },
          { data: payload }
        );
        if (updated) {
          setCustomers((prev) => prev.map((c) => (c.id === id ? updated : c)));
          setIsBackendConnected(true);
        }
      } catch (err) {
        console.warn("Failed to update customer via API:", err);
      }
    },
    []
  );

  const deleteCustomer = useCallback(
    async (id: string) => {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      try {
        await apiCaller.delete({ url: `/api/customers/${id}` });
        setIsBackendConnected(true);
      } catch (err) {
        console.warn("Failed to delete customer via API:", err);
      }
    },
    []
  );

  const updateDeal = useCallback((dealId: string, updates: Partial<Deal>) => {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? { ...d, ...updates, updatedAt: new Date().toISOString() }
          : d
      )
    );
    apiCaller
      .patch<Deal>({ url: `/api/deals/${dealId}` }, { data: updates })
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
      apiCaller
        .patch<Organization>(
          { url: `/api/organizations/${orgId}` },
          { data: updates }
        )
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

      apiCaller
        .post<Activity>({ url: "/api/activities" }, { data: newAct })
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
        apiCaller
          .post<Deal>(
            { url: `/api/deals/${dealId}/transition` },
            { data: { targetStageId } }
          )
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
      apiCaller
        .post<Deal>(
          { url: `/api/deals/${dealId}/transition` },
          { data: { targetStageId, reason, extraData } }
        )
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
      apiCaller
        .patch<Organization>(
          { url: `/api/organizations/${orgId}/stage` },
          { data: { targetCustomerStage: targetStageId } }
        )
        .then(() => setIsBackendConnected(true))
        .catch((err) => console.warn("Failed stage move:", err));
    },
    []
  );

  const promoteToLoyal = useCallback((orgId: string) => {
    apiCaller
      .patch<Organization>(
        { url: `/api/organizations/${orgId}/stage` },
        { data: { targetCustomerStage: "loyal" } }
      )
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
    apiCaller
      .post<Deal>(
        { url: `/api/deals/${undoState.dealId}/transition` },
        { data: { targetStageId: undoState.fromStageId } }
      )
      .then(() => refreshFromBackend())
      .catch((err) => console.warn("Failed undo:", err));
    setUndoState(null);
  }, [undoState, refreshFromBackend]);

  const clearUndo = useCallback(() => setUndoState(null), []);

  return (
    <CRMContext.Provider
      value={{
        customers,
        setCustomers,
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

        isCustomerCreateModalOpen,
        setIsCustomerCreateModalOpen,

        editingCustomer,
        setEditingCustomer,

        loyalRecommendationOrg,
        setLoyalRecommendationOrg,

        isBackendConnected,
        setIsBackendConnected,
        refreshFromBackend,
        fetchCustomers,
        resetData,

        getCustomerById,
        getOrgById,
        getContactById,
        createCustomer,
        createDeal,
        updateDeal,
        updateCustomer,
        deleteCustomer,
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
