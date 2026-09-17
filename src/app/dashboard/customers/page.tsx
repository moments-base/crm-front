"use client";

import { Plus, RefreshCw, Search, UserRound } from "lucide-react";
import { useCustomers } from "./_hook/useCustomers";
import CreateCustomerForm from "./_components/CreateCustomerForm";
import CustomerDetailPanel from "./_components/CustomerDetailPanel";
import CustomerCard from "./_components/CustomerCard";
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
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1440px]">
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

        <section className="min-h-[520px] rounded-lg border border-black/[0.055] bg-[#f3f4f5] p-3">
          <div className="mb-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-400/70" />
              <h2 className="text-xs font-semibold">전체 고객</h2>
              <span className="rounded bg-white/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                {filteredCustomers.length}
              </span>
            </div>
            <span className="text-[10px] text-foreground/35">최근 등록순</span>
          </div>

          {filteredCustomers.length === 0 && !isLoading ? (
            <div className="rounded-md border border-dashed border-black/10 bg-white/30 px-6 py-20 text-center">
              <UserRound className="mx-auto mb-3 h-7 w-7 text-foreground/20" />
              <h2 className="text-sm font-medium">고객이 없습니다</h2>
              <p className="mt-1 text-xs text-foreground/45">첫 고객을 등록해 보세요.</p>
            </div>
          ) : isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="h-44 animate-pulse rounded-md bg-white/70" />
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {filteredCustomers.map((customer) => (
                <CustomerCard
                  key={customer.id}
                  customer={customer}
                  onOpen={() => setSelectedCustomerId(customer.id)}
                />
              ))}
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
