"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  UserRound,
  Users,
} from "lucide-react";
import { useCustomers } from "./_hook/useCustomers";
import CreateCustomerForm from "./_components/CreateCustomerForm";
import CustomerDetailPanel from "./_components/CustomerDetailPanel";

const AVATAR_COLORS = [
  "bg-primary text-white",
  "bg-sub text-white",
  "bg-accent text-white",
  "bg-highlight text-white",
  "bg-teal-700 text-white",
  "bg-amber-700 text-white",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function CustomersPage() {
  const router = useRouter();
  const [openCreateForm, setOpenCreateForm] = useState<boolean>(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const autoOpenedTeamIdRef = useRef<string | null>(null);

  const {
    customers,
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    loadCustomers,
    team,
  } = useCustomers();

  // 고객이 한 명도 존재하지 않을 때 자동으로 고객 등록 팝업 띄우기
  useEffect(() => {
    if (!isLoading && team && customers.length === 0) {
      if (autoOpenedTeamIdRef.current !== team.id) {
        autoOpenedTeamIdRef.current = team.id;
        setOpenCreateForm(true);
      }
    }
  }, [isLoading, team, customers.length]);

  useEffect(() => {
    const syncCustomerFromUrl = () => {
      const customerId = new URLSearchParams(window.location.search).get("customerId");
      setSelectedCustomerId(customerId);
    };
    const initialSync = window.setTimeout(syncCustomerFromUrl, 0);
    window.addEventListener("popstate", syncCustomerFromUrl);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("popstate", syncCustomerFromUrl);
    };
  }, []);

  const openCustomerDetail = (customerId: string) => {
    setSelectedCustomerId(customerId);
    router.push(`/dashboard/customers?customerId=${encodeURIComponent(customerId)}`, {
      scroll: false,
    });
  };

  const closeCustomerDetail = () => {
    setSelectedCustomerId(null);
    router.replace("/dashboard/customers", { scroll: false });
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1440px]">
        {/* Top Header */}
        <header className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-primary sm:text-[24px]">
              고객
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-[13px]">
              고객 정보와 연락처 및 상담 내역을 관리하세요.
            </p>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => void loadCustomers()}
              disabled={isLoading}
              aria-label="고객 목록 새로고침"
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50 disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => setOpenCreateForm(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              고객 추가
            </button>
          </div>
        </header>

        {/* Search Filter Bar */}
        <div className="mb-4 flex flex-col items-stretch justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-2xs">
              <Users className="h-3.5 w-3.5 text-sub" />
              전체 고객 <span className="font-extrabold text-accent">{customers.length}</span>명
            </span>
          </div>

          <label className="relative block w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="고객 이름, 소속, 이메일 검색"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
            />
          </label>
        </div>

        {/* Customer Content Section */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.055)]">
          {customers.length === 0 && !isLoading ? (
            <div className="px-6 py-14 text-center sm:py-20">
              <div className="mx-auto mb-3.5 grid h-12 w-12 place-items-center rounded-2xl bg-sub/10 text-sub shadow-2xs">
                <UserRound className="h-6 w-6" />
              </div>
              <h2 className="text-sm font-bold text-primary">등록된 고객이 없습니다</h2>
              <p className="mt-1 text-xs text-slate-400">새로운 고객을 등록하여 관리를 시작해 보세요.</p>
              <button
                type="button"
                onClick={() => setOpenCreateForm(true)}
                className="mt-4 inline-flex h-8 items-center gap-1 rounded-xl bg-primary px-3 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90"
              >
                <Plus className="h-3 w-3" /> 첫 고객 등록하기
              </button>
            </div>
          ) : filteredCustomers.length === 0 && !isLoading ? (
            <div className="px-6 py-14 text-center sm:py-20">
              <div className="mx-auto mb-3.5 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400 shadow-2xs">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="text-sm font-bold text-primary">검색 결과가 없습니다</h2>
              <p className="mt-1 text-xs text-slate-400">
                &apos;{query}&apos;에 일치하는 고객 정보를 찾을 수 없습니다.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile View: Touch-Friendly Card List */}
              <div className="divide-y divide-slate-100 md:hidden">
                {filteredCustomers.map((customer) => {
                  const avatarColor = getAvatarColor(customer.name || "고객");
                  return (
                    <article
                      key={customer.id}
                      onClick={() => openCustomerDetail(customer.id)}
                      className="cursor-pointer p-4 transition-colors hover:bg-slate-50/80 active:bg-slate-100/60"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xs font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                          >
                            {customer.name ? customer.name.slice(0, 1) : "고"}
                          </span>
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-primary">
                              {customer.name}
                            </h3>
                            {customer.affiliation && (
                              <span className="mt-0.5 inline-block truncate rounded-md bg-sub/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary border border-sub/20 max-w-[160px]">
                                {customer.affiliation}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-xs text-slate-400 shrink-0">
                          <span>
                            {new Intl.DateTimeFormat("ko-KR", {
                              month: "short",
                              day: "numeric",
                            }).format(new Date(customer.createdAt))}
                          </span>
                          <ChevronRight className="h-4 w-4 text-slate-300" />
                        </div>
                      </div>

                      {(customer.email || customer.phoneNumber) && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-slate-600">
                          {customer.email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3 w-3 text-slate-400" />
                              <span className="truncate max-w-[200px]">{customer.email}</span>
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
                    </article>
                  );
                })}
              </div>

              {/* Desktop / Tablet View: Wide Data Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] table-fixed text-left text-[13px]">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-sub">
                    <tr>
                      <th className="w-[24%] px-5 py-3.5">고객명</th>
                      <th className="w-[20%] py-3.5">소속 / 회사</th>
                      <th className="w-[26%] py-3.5">이메일</th>
                      <th className="w-[18%] py-3.5">연락처</th>
                      <th className="w-[12%] pr-5 text-right py-3.5">등록일</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/80 text-slate-700">
                    {filteredCustomers.map((customer) => {
                      const avatarColor = getAvatarColor(customer.name || "고객");
                      return (
                        <tr
                          key={customer.id}
                          onClick={() => openCustomerDetail(customer.id)}
                          className="group h-14 cursor-pointer transition-colors hover:bg-slate-50/80"
                        >
                          <td className="px-5 pr-4">
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                              >
                                {customer.name ? customer.name.slice(0, 1) : "고"}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span className="truncate font-bold text-primary group-hover:text-sub transition-colors">
                                  {customer.name}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="pr-4">
                            {customer.affiliation ? (
                              <span className="inline-block truncate rounded-lg bg-sub/10 px-2.5 py-1 text-[11px] font-semibold text-primary border border-sub/20 max-w-[180px]">
                                {customer.affiliation}
                              </span>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                          <td className="pr-4">
                            {customer.email ? (
                              <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-600">
                                <Mail className="h-3.5 w-3.5 text-slate-400" />
                                <span className="truncate">{customer.email}</span>
                              </span>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                          <td className="pr-4">
                            {customer.phoneNumber ? (
                              <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-600">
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
                              <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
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
      </main>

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
          onClose={closeCustomerDetail}
          onUpdated={loadCustomers}
        />
      )}
    </div>
  );
}
