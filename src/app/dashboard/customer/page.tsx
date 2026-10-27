"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Mail, Phone, Plus, Search, UserRound, Users } from "lucide-react";
import type {
  CustomerFunnelRequest,
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import { useCustomers } from "./_hook/useCustomers";
import CreateCustomerForm from "./_components/CreateCustomerForm";
import CustomerDetailPanel from "./_components/CustomerDetailPanel";
import CustomerFunnelBox from "./_components/CustomerFunnelBox";
import CustomerFunnelFormPanel from "./_components/CustomerFunnelFormPanel";
import CustomerManagementLayout from "./_components/CustomerManagementLayout";
import LostCustomerFunnelPanel from "./_components/LostCustomerFunnelPanel";
import { useCreateCustomerFunnel } from "./_hook/useCreateCustomerFunnel";
import { useDeleteCustomerFunnel } from "./_hook/useDeleteCustomerFunnel";
import { useCustomerFunnel } from "./_hook/useCustomerFunnel";
import { useUpdateCustomerFunnel } from "./_hook/useUpdateCustomerFunnel";
import {
  getCustomerAvatarClass,
  getCustomerDisplayName,
} from "../_lib/customerPresentation";

const STAGE_LABELS: Record<string, string> = {
  TEMPORARY: "임시",
  POTENTIAL: "연락",
  INTERESTED: "답장",
  ACTIVE: "검토",
  LOYAL: "계약",
  LOST: "이탈",
};

export default function CustomersPage() {
  return (
    <Suspense fallback={null}>
      <CustomersPageContent />
    </Suspense>
  );
}

function CustomersPageContent() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openCreateForm, setOpenCreateForm] = useState<boolean>(false);
  const autoOpenedTeamIdRef = useRef<string | null>(null);

  const {
    customers,
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    loadCustomers,
    team,
    error: customerError,
  } = useCustomers();
  const {
    funnels,
    customers: funnelCustomers,
    isLoading: areFunnelsLoading,
    error: funnelQueryError,
    loadFunnels,
  } = useCustomerFunnel();
  const { createFunnel, isCreating, createError } =
    useCreateCustomerFunnel(loadFunnels);
  const { updateFunnel, isUpdating, updateError } =
    useUpdateCustomerFunnel(loadFunnels);
  const { deleteFunnel, isDeleting, deleteError } =
    useDeleteCustomerFunnel(loadFunnels);
  const selectedCustomerId = searchParams.get("customerId");
  const view = searchParams.get("view") === "funnel" ? "funnel" : "list";
  const [formStatus, setFormStatus] = useState<CustomerFunnelStatus | null>(
    null,
  );
  const [isLostPanelOpen, setIsLostPanelOpen] = useState(false);
  const isFunnelSaving = isCreating || isUpdating || isDeleting;
  const funnelError =
    createError || updateError || deleteError || funnelQueryError;
  const openCustomer = useCallback(
    (customerId: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("customerId", customerId);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );
  const closeCustomer = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("customerId");
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }, [pathname, router, searchParams]);

  // 고객이 한 명도 존재하지 않을 때 자동으로 고객 등록 팝업 띄우기
  useEffect(() => {
    if (
      view === "list" &&
      !isLoading &&
      !customerError &&
      team &&
      customers.length === 0
    ) {
      if (autoOpenedTeamIdRef.current !== team.id) {
        autoOpenedTeamIdRef.current = team.id;
        setOpenCreateForm(true);
      }
    }
  }, [customerError, isLoading, team, customers.length, view]);

  const setView = useCallback(
    (nextView: "list" | "funnel") => {
      const params = new URLSearchParams(searchParams.toString());
      if (nextView === "funnel") params.set("view", "funnel");
      else params.delete("view");
      params.delete("customerId");
      router.replace(
        params.size ? `${pathname}?${params.toString()}` : pathname,
        { scroll: false },
      );
      setFormStatus(null);
      setIsLostPanelOpen(false);
    },
    [pathname, router, searchParams],
  );

  const filteredFunnels = funnels.filter((funnel) => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return true;
    return [funnel.customerName, funnel.customerAffiliation || ""].some(
      (value) => value.toLowerCase().includes(keyword),
    );
  });
  const lostFunnels = funnels.filter((funnel) => funnel.status === "LOST");
  const visibleFilteredCustomers = filteredCustomers.filter(
    (customer) => customer.funnelStatus !== "LOST",
  );

  const openFunnelCreate = (status: CustomerFunnelStatus = "POTENTIAL") => {
    setIsLostPanelOpen(false);
    setFormStatus(status);
  };
  const moveFunnel = async (funnelId: string, status: CustomerFunnelStatus) => {
    const funnel = funnels.find((item) => item.id === funnelId);
    if (!funnel || funnel.status === status) return;
    const request: CustomerFunnelRequest = {
      customerId: funnel.customerId,
      status,
    };
    await updateFunnel(funnel.id, request);
  };
  const handleCustomerUpdated = () => {
    void loadCustomers();
    void loadFunnels();
  };

  return (
    <>
      <CustomerManagementLayout
        view={view}
        lostCustomerCount={lostFunnels.length}
        query={query}
        onViewChange={setView}
        onOpenLostCustomers={() => setIsLostPanelOpen(true)}
        onOpenCreate={() =>
          view === "list" ? setOpenCreateForm(true) : openFunnelCreate()
        }
        onQueryChange={setQuery}
        error={view === "list" ? customerError : funnelError}
        onRetry={() => void (view === "list" ? loadCustomers() : loadFunnels())}
      >
        {/* Customer Content Section */}
        {view === "funnel" ? (
          <CustomerFunnelBox
            funnels={filteredFunnels}
            isLoading={areFunnelsLoading}
            onSelectFunnel={(funnel: CustomerFunnelResponse) =>
              openCustomer(funnel.customerId)
            }
            onOpenCreate={openFunnelCreate}
            onMoveFunnel={moveFunnel}
          />
        ) : (
          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.055)]">
            {isLoading ? (
              <div
                aria-busy="true"
                aria-label="고객 목록 불러오는 중"
                className="space-y-px bg-slate-100"
              >
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="h-16 animate-pulse bg-white p-4">
                    <div className="h-8 rounded-xl bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : customerError ? (
              <div className="grid min-h-48 place-items-center px-6 text-center text-xs text-slate-400">
                목록을 다시 불러오면 고객 정보가 표시됩니다.
              </div>
            ) : customers.length === 0 ? (
              <div className="px-6 py-14 text-center sm:py-20">
                <div className="mx-auto mb-3.5 grid h-12 w-12 place-items-center rounded-2xl bg-sub/10 text-sub shadow-2xs">
                  <UserRound className="h-6 w-6" />
                </div>
                <h2 className="text-sm font-bold text-primary">
                  등록된 고객이 없습니다
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  새로운 고객을 등록하여 관리를 시작해 보세요.
                </p>
                <button
                  type="button"
                  onClick={() => setOpenCreateForm(true)}
                  className="mt-4 inline-flex h-8 items-center gap-1 rounded-xl bg-brand-deep px-3 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-brand-teal"
                >
                  <Plus className="h-3 w-3" /> 첫 고객 등록하기
                </button>
              </div>
            ) : visibleFilteredCustomers.length === 0 && !isLoading ? (
              <div className="px-6 py-14 text-center sm:py-20">
                <div className="mx-auto mb-3.5 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400 shadow-2xs">
                  <Search className="h-6 w-6" />
                </div>
                <h2 className="text-sm font-bold text-primary">
                  검색 결과가 없습니다
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  &apos;{query}&apos;에 일치하는 고객 정보를 찾을 수 없습니다.
                </p>
              </div>
            ) : (
              <>
                {/* Mobile View: Touch-Friendly Card List */}
                <div className="divide-y divide-slate-100 md:hidden">
                  {visibleFilteredCustomers.map((customer) => {
                    const customerName = getCustomerDisplayName(customer.name);
                    const avatarColor = getCustomerAvatarClass(customerName);
                    return (
                      <button
                        type="button"
                        key={customer.id}
                        onClick={() => openCustomer(customer.id)}
                        className="w-full p-4 text-left transition-colors hover:bg-brand-cyan/5 focus-visible:bg-brand-cyan/5 focus-visible:outline-none"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xs font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                            >
                              {customerName.slice(0, 1)}
                            </span>
                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-bold text-primary">
                                {customerName}
                              </h3>
                              {customer.affiliation && (
                                <span className="mt-0.5 inline-block truncate rounded-md bg-sub/10 px-1.5 py-0.5 text-mini font-semibold text-primary border border-sub/20 max-w-[160px]">
                                  {customer.affiliation}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 text-xs text-slate-400 shrink-0">
                            {customer.funnelStatus && (
                              <span className="rounded-full bg-brand-cyan/10 px-2 py-1 text-mini font-bold text-brand-teal">
                                {STAGE_LABELS[customer.funnelStatus] ??
                                  customer.funnelStatus}
                              </span>
                            )}
                            <span className="hidden sm:inline">
                              {new Intl.DateTimeFormat("ko-KR", {
                                month: "short",
                                day: "numeric",
                              }).format(new Date(customer.createdAt))}
                            </span>
                          </div>
                        </div>

                        {(customer.email || customer.phoneNumber) && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                            {customer.email && (
                              <span className="inline-flex items-center gap-1">
                                <Mail className="h-3 w-3 text-slate-400" />
                                <span className="truncate max-w-[200px]">
                                  {customer.email}
                                </span>
                              </span>
                            )}
                            {customer.phoneNumber && (
                              <span className="inline-flex items-center gap-1">
                                <Phone className="h-3 w-3 text-slate-400" />
                                <span>{customer.phoneNumber}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Desktop / Tablet View: Wide Data Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[760px] table-fixed text-left text-xs">
                    <thead className="border-b border-slate-100 bg-slate-50/70 text-mini font-bold uppercase tracking-wider text-sub">
                      <tr>
                        <th className="w-[24%] px-5 py-3.5">고객명</th>
                        <th className="w-[20%] py-3.5">소속 / 회사</th>
                        <th className="w-[26%] py-3.5">이메일</th>
                        <th className="w-[18%] py-3.5">연락처</th>
                        <th className="w-[12%] pr-5 text-right py-3.5">
                          등록일
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100/80 text-slate-700">
                      {visibleFilteredCustomers.map((customer) => {
                        const customerName = getCustomerDisplayName(
                          customer.name,
                        );
                        const avatarColor =
                          getCustomerAvatarClass(customerName);
                        return (
                          <tr key={customer.id} className="h-14">
                            <td className="px-5 pr-4">
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                                >
                                  {customerName.slice(0, 1)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openCustomer(customer.id)}
                                  className="min-w-0 flex-1 text-left hover:text-brand-teal focus-visible:rounded focus-visible:outline-2 focus-visible:outline-brand-cyan"
                                >
                                  <span className="block truncate font-bold text-primary">
                                    {customerName}
                                  </span>
                                  {customer.funnelStatus && (
                                    <span className="mt-0.5 inline-block rounded-full bg-brand-cyan/10 px-1.5 py-0.5 text-mini font-bold text-brand-teal">
                                      {STAGE_LABELS[customer.funnelStatus] ??
                                        customer.funnelStatus}
                                    </span>
                                  )}
                                </button>
                              </div>
                            </td>
                            <td className="pr-4">
                              {customer.affiliation ? (
                                <span className="inline-block truncate rounded-lg bg-sub/10 px-2.5 py-1 text-mini font-semibold text-primary border border-sub/20 max-w-[180px]">
                                  {customer.affiliation}
                                </span>
                              ) : (
                                <span className="text-slate-300">-</span>
                              )}
                            </td>
                            <td className="pr-4">
                              {customer.email ? (
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                                  <span className="truncate">
                                    {customer.email}
                                  </span>
                                </span>
                              ) : (
                                <span className="text-slate-300">-</span>
                              )}
                            </td>
                            <td className="pr-4">
                              {customer.phoneNumber ? (
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                                  <span>{customer.phoneNumber}</span>
                                </span>
                              ) : (
                                <span className="text-slate-300">-</span>
                              )}
                            </td>
                            <td className="pr-5 text-right">
                              <div className="flex items-center justify-end gap-1.5 text-xs text-slate-400">
                                <span>
                                  {new Intl.DateTimeFormat("ko-KR", {
                                    month: "short",
                                    day: "numeric",
                                  }).format(new Date(customer.createdAt))}
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}
      </CustomerManagementLayout>

      {openCreateForm && (
        <CreateCustomerForm
          setOpenCreateForm={setOpenCreateForm}
          reload={loadCustomers}
        />
      )}

      {selectedCustomerId && (
        <CustomerDetailPanel
          key={selectedCustomerId}
          customerId={selectedCustomerId}
          onClose={closeCustomer}
          onUpdated={handleCustomerUpdated}
        />
      )}

      {view === "funnel" && formStatus && !selectedCustomerId && (
        <CustomerFunnelFormPanel
          initialStatus={formStatus}
          customers={funnelCustomers}
          isSaving={isFunnelSaving}
          error={funnelError}
          onClose={() => setFormStatus(null)}
          onCreate={createFunnel}
          onUpdate={updateFunnel}
          onDelete={deleteFunnel}
        />
      )}

      {isLostPanelOpen && !selectedCustomerId && (
        <LostCustomerFunnelPanel
          funnels={lostFunnels}
          onClose={() => setIsLostPanelOpen(false)}
          onSelect={(funnel) => openCustomer(funnel.customerId)}
        />
      )}
    </>
  );
}
