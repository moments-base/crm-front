"use client";

import {
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  UserRound,
} from "lucide-react";
import { useCustomers } from "./_hook/useCustomers";
import CreateCustomerForm from "./_components/CreateCustomerForm";
import CustomerDetailPanel from "./_components/CustomerDetailPanel";
import { useState } from "react";

export default function CustomersPage() {

  const [openCreateForm, setOpenCreateForm] = useState<boolean>(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const {
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    loadCustomers,
  } = useCustomers();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-[1440px] px-5 py-10 lg:px-8">
        <header className="mb-7 flex items-center justify-between">
          <div>
            <h1 className="text-[25px] font-semibold tracking-tight">고객</h1>
            <p className="mt-1 text-[13px] text-foreground/50">고객 정보와 연락처를 관리하세요.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadCustomers()}
              disabled={isLoading}
              aria-label="고객 목록 새로고침"
              className="grid h-8 w-8 place-items-center rounded-md border border-primary/10 text-foreground/50 transition-colors hover:bg-primary/5 hover:text-foreground disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => setOpenCreateForm(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              <Plus className="h-3.5 w-3.5" /> 고객 추가
            </button>
          </div>
        </header>

        <div className="mb-4 flex justify-end">
          <div className="flex items-center gap-2">
            <label className="relative block min-w-0 flex-1 md:w-64 md:flex-none">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/35" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="고객 검색"
                className="h-8 w-full rounded-md border border-primary/10 bg-background pl-8 pr-3 text-[13px] outline-none placeholder:text-foreground/35 focus:border-primary/30"
              />
            </label>
          </div>
        </div>

        <section className="overflow-hidden border-y border-primary/10 bg-background">
          {filteredCustomers.length === 0 && !isLoading ? (
            <div className="px-6 py-20 text-center">
              <UserRound className="mx-auto mb-3 h-7 w-7 text-foreground/20" />
              <h2 className="text-sm font-medium">고객이 없습니다</h2>
              <p className="mt-1 text-xs text-foreground/45">첫 고객을 등록해 보세요.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] table-fixed text-left text-[13px]">
                <thead className="border-b border-primary/10 text-[13px] text-foreground/45">
                  <tr>
                    <th className="w-[18%] px-3 py-3 font-medium">고객</th>
                    <th className="w-[18%] py-3 font-medium">소속</th>
                    <th className="w-[25%] py-3 font-medium">이메일</th>
                    <th className="w-[18%] py-3 font-medium">전화번호</th>
                    <th className="w-24 py-3 font-medium">등록일</th>
                    <th className="w-10 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  {filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      onClick={() => setSelectedCustomerId(customer.id)}
                      className="group h-12 cursor-pointer transition-colors hover:bg-primary/[0.04]"
                    >
                      <td className="px-3 pr-4">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                            {customer.name.slice(0, 1)}
                          </span>
                          <span className="truncate font-medium">{customer.name}</span>
                        </div>
                      </td>
                      <td className="truncate pr-4 text-foreground/65">{customer.affiliation || "-"}</td>
                      <td className="truncate pr-4 text-foreground/65">{customer.email || "-"}</td>
                      <td className="truncate pr-4 text-foreground/65">{customer.phoneNumber || "-"}</td>
                      <td className="whitespace-nowrap text-xs text-foreground/55">{new Date(customer.createdAt).toLocaleDateString("ko-KR")}</td>
                      <td>
                        <button type="button" aria-label={`${customer.name} 메뉴`} onClick={(event) => event.stopPropagation()} className="grid h-7 w-7 place-items-center rounded text-foreground/40 opacity-0 hover:bg-primary/5 hover:text-foreground group-hover:opacity-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <p className="mt-3 text-right text-xs text-foreground/40">총 {filteredCustomers.length}명</p>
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
          onClose={() => setSelectedCustomerId(null)}
          onUpdated={loadCustomers}
        />
      )}
    </div>
  );
}
