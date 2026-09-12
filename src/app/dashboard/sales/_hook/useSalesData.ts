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
  CustomerResponse,
  CustomerCreateRequest,
  CustomerUpdateRequest,
} from "@/types/crm";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import { apiCaller } from "@/lib/apiCaller";
import { CrmBootstrapData } from "@/types/crm";

export const SALES_STAGES: PipelineStage[] = [
  {
    id: "lead",
    pipelineId: "sales",
    name: "신규 리드",
    position: 0,
    defaultProbability: 0.1,
    color: "#64748b", // slate
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 7,
  },
  {
    id: "proposal",
    pipelineId: "sales",
    name: "제안",
    position: 1,
    defaultProbability: 0.4,
    color: "#f59e0b", // amber
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 10,
  },
  {
    id: "negotiation",
    pipelineId: "sales",
    name: "협상",
    position: 2,
    defaultProbability: 0.7,
    color: "#06b6d4", // cyan
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 7,
  },
  {
    id: "won",
    pipelineId: "sales",
    name: "첫 구매",
    position: 3,
    defaultProbability: 1.0,
    color: "#10b981", // emerald
    isWonStage: true,
    isLostStage: false,
  },
];

export interface CreateDealInput {
  name: string; // 딜/계약 이름
  companyName?: string; // 회사명 (Customer)
  customerName?: string; // 고객/담당자 이름 (Customer)
  email?: string; // 이메일 주소 (Customer)
  phone?: string; // 휴대전화 번호 (Customer)
  memo?: string; // 특이사항 및 메모 (Customer)
  stageId: string;
  expectedAmount: number;
  nextAction?: string;
  nextActionAt?: string;

  // 이전 버전 호환 필드
  orgName?: string;
  contactName?: string;
  contactJobTitle?: string;
  industry?: string;
}

// 초기 샘플 딜 (백엔드 Customer 데이터와 연동)
const INITIAL_DEALS: Deal[] = [
  {
    id: "deal-1",
    customerId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    customer: INITIAL_CUSTOMERS[0],
    organizationId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    name: "엔터프라이즈 B2B 솔루션 공급 계약",
    stageId: "proposal",
    expectedAmount: 25000000,
    probability: 0.4,
    ownerId: "user-1",
    ownerName: "김민우 (대표)",
    nextAction: "최종 견적서 전달 및 기술 질의 회신",
    nextActionAt: "2026-03-12T14:00:00Z",
    status: "open",
    enteredCurrentStageAt: "2026-03-04T10:00:00Z",
    createdAt: "2026-03-01T09:00:00Z",
    updatedAt: "2026-03-08T14:30:00Z",
    version: 1,
  },
  {
    id: "deal-2",
    customerId: "4ba85f64-5717-4562-b3fc-2c963f66afb7",
    customer: INITIAL_CUSTOMERS[1],
    organizationId: "4ba85f64-5717-4562-b3fc-2c963f66afb7",
    name: "클라우드 CRM 연동 및 데이터 마이그레이션",
    stageId: "negotiation",
    expectedAmount: 48000000,
    probability: 0.7,
    ownerId: "user-1",
    ownerName: "김민우 (대표)",
    nextAction: "계약 조항 협의 및 SLA 조건 조율",
    nextActionAt: "2026-03-10T16:00:00Z",
    status: "open",
    enteredCurrentStageAt: "2026-03-06T15:00:00Z",
    createdAt: "2026-03-02T10:15:00Z",
    updatedAt: "2026-03-07T11:00:00Z",
    version: 1,
  },
  {
    id: "deal-3",
    customerId: "5ca85f64-5717-4562-b3fc-2c963f66afc8",
    customer: INITIAL_CUSTOMERS[2],
    organizationId: "5ca85f64-5717-4562-b3fc-2c963f66afc8",
    name: "물류 데이터 실시간 대시보드 구축 건",
    stageId: "lead",
    expectedAmount: 18000000,
    probability: 0.1,
    ownerId: "user-1",
    ownerName: "김민우 (대표)",
    nextAction: "1차 미팅 일정 수립 및 회사소개서 송부",
    nextActionAt: "2026-03-11T11:00:00Z",
    status: "open",
    enteredCurrentStageAt: "2026-03-03T11:30:00Z",
    createdAt: "2026-03-03T11:30:00Z",
    updatedAt: "2026-03-06T16:45:00Z",
    version: 1,
  },
  {
    id: "deal-4",
    customerId: "6da85f64-5717-4562-b3fc-2c963f66afd9",
    customer: INITIAL_CUSTOMERS[3],
    organizationId: "6da85f64-5717-4562-b3fc-2c963f66afd9",
    name: "1차 라이선스 계약 및 온보딩 지원",
    stageId: "won",
    expectedAmount: 32000000,
    actualAmount: 32000000,
    probability: 1.0,
    closedAt: "2026-03-05T13:20:00Z",
    ownerId: "user-1",
    ownerName: "김민우 (대표)",
    nextAction: "월간 운영 성과 보고서 송부",
    nextActionAt: "2026-03-25T10:00:00Z",
    status: "won",
    enteredCurrentStageAt: "2026-03-05T13:20:00Z",
    createdAt: "2026-02-15T08:00:00Z",
    updatedAt: "2026-03-05T13:20:00Z",
    version: 2,
  },
];

export function useSalesData() {
  const [customers, setCustomers] = useState<CustomerResponse[]>(INITIAL_CUSTOMERS);
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [salesStages, setSalesStages] = useState<PipelineStage[]>(SALES_STAGES);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [transitions, setTransitions] = useState<StageTransition[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // 1. 백엔드(Spring Boot)로부터 고객 및 CRM 데이터 동기화
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);

      // 백엔드 Customer API (/api/customers) 우선 조회
      try {
        const backendCustomers = await apiCaller.get<CustomerResponse[]>({ url: "/api/customers" });
        if (backendCustomers && backendCustomers.length > 0) {
          setCustomers(backendCustomers);
          setIsBackendConnected(true);
        }
      } catch {
        // Customer API 통신 실패 시 아래 bootstrap 시도
      }

      const data = await apiCaller.get<CrmBootstrapData>({ url: "/api/crm/bootstrap" });
      if (data) {
        setIsBackendConnected(true);
        if (data.customers && data.customers.length > 0) {
          setCustomers(data.customers);
        }
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.deals?.length > 0) setDeals(data.deals);
        if (data.organizations?.length > 0) setOrganizations(data.organizations);
        if (data.contacts?.length > 0) setContacts(data.contacts);
        if (data.activities?.length > 0) setActivities(data.activities);
        if (data.purchases?.length > 0) setPurchases(data.purchases);
        if (data.transitions?.length > 0) setTransitions(data.transitions);
      }
    } catch (err) {
      console.info("Backend unreachable, using local state:", err);
      setIsBackendConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  // 2. 고객 및 조직 조회 헬퍼
  const getCustomerById = useCallback(
    (id?: string): CustomerResponse | undefined => {
      if (!id) return undefined;
      return customers.find((c) => c.id === id);
    },
    [customers]
  );

  const getOrgById = useCallback(
    (id?: string): Organization | undefined => {
      if (!id) return undefined;
      const org = organizations.find((o) => o.id === id);
      if (org) return org;

      // Organization에 없을 경우 Customer 정보 기반으로 브릿지 객체 반환
      const customer = customers.find((c) => c.id === id);
      if (customer) {
        return {
          id: customer.id,
          name: customer.companyName || customer.name,
          companyName: customer.companyName,
          email: customer.email,
          phone: customer.phone,
          memo: customer.memo,
          lifecycleStage: "customer",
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
    (id?: string): Contact | undefined => {
      if (!id) return undefined;
      const contact = contacts.find((c) => c.id === id);
      if (contact) return contact;

      // Contact에 없을 경우 Customer 정보 기반 브릿지 반환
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

  // 3. 백엔드 CustomerCreateRequest 및 새 Deal 등록
  const createDeal = useCallback(
    async (payload: CreateDealInput) => {
      const now = new Date().toISOString();
      // 백엔드 Customer 스펙: name(필수), companyName, email, phone, memo
      const customerName = payload.customerName || payload.name || payload.contactName || "담당자";
      const companyName = payload.companyName || payload.orgName || "(주)신규고객사";
      const customerId = `cust-${Date.now()}`;

      const newCustomer: CustomerResponse = {
        id: customerId,
        companyName,
        name: customerName,
        email: payload.email,
        phone: payload.phone,
        memo: payload.memo,
        createdAt: now,
        updatedAt: now,
      };

      setCustomers((prev) => [newCustomer, ...prev]);

      const stage = salesStages.find((s) => s.id === payload.stageId) || salesStages[0];
      const newDeal: Deal = {
        id: `deal-${Date.now()}`,
        customerId,
        customer: newCustomer,
        organizationId: customerId,
        primaryContactId: customerId,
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

      // 백엔드 API와 비동기 연동 (Customer 생성)
      try {
        const createReq: CustomerCreateRequest = {
          name: customerName,
          companyName,
          email: payload.email,
          phone: payload.phone,
          memo: payload.memo,
        };
        const savedCustomer = await apiCaller.post<CustomerResponse>(
          { url: "/api/customers" },
          { data: createReq }
        );
        if (savedCustomer) {
          setIsBackendConnected(true);
          // 서버에서 발급된 UUID로 교체
          setCustomers((prev) =>
            prev.map((c) => (c.id === customerId ? savedCustomer : c))
          );
          setDeals((prev) =>
            prev.map((d) =>
              d.id === newDeal.id
                ? { ...d, customerId: savedCustomer.id, customer: savedCustomer, organizationId: savedCustomer.id }
                : d
            )
          );
        }
      } catch (err) {
        console.warn("백엔드 Customer 등록 비동기 동기화 실패 (로컬 상태 유지):", err);
      }

      apiCaller
        .post<Deal>(
          { url: "/api/deals" },
          {
            data: {
              name: payload.name,
              orgName: companyName,
              companyName,
              customerName,
              email: payload.email,
              phone: payload.phone,
              memo: payload.memo,
              stageId: payload.stageId,
              expectedAmount: payload.expectedAmount,
              nextAction: payload.nextAction,
              nextActionAt: payload.nextActionAt,
            },
          }
        )
        .catch((e) => console.debug("Legacy deal sync ignored:", e));
    },
    [salesStages]
  );

  // 4. Deal 수정
  const updateDeal = useCallback(
    (dealId: string, updates: Partial<Deal>) => {
      setDeals((prev) =>
        prev.map((d) =>
          d.id === dealId
            ? { ...d, ...updates, updatedAt: new Date().toISOString() }
            : d
        )
      );
      apiCaller
        .patch<Deal>(
          { url: `/api/deals/${dealId}` },
          { data: updates }
        )
        .then(() => setIsBackendConnected(true))
        .catch((err) => {
          console.warn("Failed to sync deal update with backend:", err);
        });
    },
    []
  );

  // 5. Customer 수정 (CustomerUpdateRequest)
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

      // 연계된 Deal의 customer 필드도 함께 갱신
      setDeals((prev) =>
        prev.map((d) =>
          d.customerId === id || d.organizationId === id
            ? {
                ...d,
                customer: d.customer
                  ? {
                      ...d.customer,
                      name: payload.name,
                      companyName: payload.companyName,
                      email: payload.email,
                      phone: payload.phone,
                      memo: payload.memo,
                      updatedAt: new Date().toISOString(),
                    }
                  : undefined,
              }
            : d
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
        console.warn("Customer update API call failed:", err);
      }
    },
    []
  );

  // 6. Customer 삭제
  const deleteCustomer = useCallback(
    async (id: string) => {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      try {
        await apiCaller.delete({ url: `/api/customers/${id}` });
        setIsBackendConnected(true);
      } catch (err) {
        console.warn("Customer delete API call failed:", err);
      }
    },
    []
  );

  // 7. Activity 추가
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
    // Customer 데이터 & 헬퍼
    customers,
    setCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer,

    // Deals & Stages
    deals,
    setDeals,
    salesStages,
    setSalesStages,

    // 호환용 레거시 엔터티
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

    // 상태 및 액션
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
