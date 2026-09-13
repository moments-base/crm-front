"use client";

import {
  ArrowUpDown,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  UserRound,
} from "lucide-react";
import { useCustomers } from "./_hook/useCustomers";
import CreateCustomerForm from "./_components/CreateCustomerForm";
import { useState } from "react";

export default function CustomersPage() {

  const [openCreateForm, setOpenCreateForm] = useState<boolean>(false);
  const {
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    isOffline,
    loadCustomers,
  } = useCustomers();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-[1440px] px-5 py-6 lg:px-8">
        <header className="mb-7 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Customers</h1>
            <p className="mt-1 text-xs text-foreground/50">고객 정보와 연락처를 관리하세요.</p>
          </div>
          <div className="flex items-center gap-2">
            {isOffline && (
              <span className="hidden rounded-md bg-primary/5 px-2.5 py-1.5 text-[11px] text-foreground/55 sm:inline-flex">
                샘플 데이터
              </span>
            )}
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
              <Plus className="h-3.5 w-3.5" /> Add customer
            </button>
          </div>
        </header>

        <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <div className="inline-flex h-8 rounded-md bg-primary/5 p-0.5 text-[11px]">
              <button className="rounded-[5px] bg-background px-5 font-medium shadow-sm" type="button">All</button>
              <button className="px-5 text-foreground/45" type="button">Active</button>
              <button className="px-5 text-foreground/45" type="button">Complete</button>
            </div>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-primary/10 px-2.5 text-[11px] text-foreground/55 hover:bg-primary/5">
              <Filter className="h-3 w-3" /> Filters
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="relative block min-w-0 flex-1 md:w-64 md:flex-none">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/35" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                className="h-8 w-full rounded-md border border-primary/10 bg-background pl-8 pr-3 text-[11px] outline-none placeholder:text-foreground/35 focus:border-primary/30"
              />
            </label>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-primary/10 px-2.5 text-[11px] text-foreground/55 hover:bg-primary/5">
              <ArrowUpDown className="h-3 w-3" /> Sort order
            </button>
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
              <table className="w-full min-w-[900px] table-fixed text-left text-xs">
                <thead className="border-b border-primary/10 text-[10px] text-foreground/45">
                  <tr>
                    <th className="w-10 px-3 py-3"><input type="checkbox" aria-label="전체 고객 선택" className="h-3.5 w-3.5 accent-primary" /></th>
                    <th className="w-[20%] py-3 font-medium">Customer</th>
                    <th className="w-[11%] py-3 font-medium">Status</th>
                    <th className="w-[18%] py-3 font-medium">Company</th>
                    <th className="w-[22%] py-3 font-medium">Contact</th>
                    <th className="py-3 font-medium">Memo</th>
                    <th className="w-24 py-3 font-medium">Created</th>
                    <th className="w-10 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="group h-12 transition-colors hover:bg-primary/[0.025]">
                      <td className="px-3"><input type="checkbox" aria-label={`${customer.name} 선택`} className="h-3.5 w-3.5 accent-primary" /></td>
                      <td className="pr-4">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                            {customer.name.slice(0, 1)}
                          </span>
                          <span className="truncate font-medium">{customer.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="inline-flex items-center gap-1.5 rounded border border-cyan-100 bg-cyan-50 px-2 py-1 text-[10px] font-medium text-cyan-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" /> Active
                        </span>
                      </td>
                      <td className="truncate pr-4 text-foreground/65">{customer.companyName || "-"}</td>
                      <td className="pr-4 text-foreground/65">
                        <div className="truncate">{customer.email || customer.phone || "-"}</div>
                      </td>
                      <td className="truncate pr-4 text-foreground/50">{customer.memo || "-"}</td>
                      <td className="whitespace-nowrap text-[11px] text-foreground/55">{new Date(customer.createdAt).toLocaleDateString("ko-KR")}</td>
                      <td>
                        <button type="button" aria-label={`${customer.name} 메뉴`} className="grid h-7 w-7 place-items-center rounded text-foreground/40 opacity-0 hover:bg-primary/5 hover:text-foreground group-hover:opacity-100">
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
        <p className="mt-3 text-right text-[11px] text-foreground/40">{filteredCustomers.length} customers</p>
      </main>

      {openCreateForm && (
        <CreateCustomerForm
          setOpenCreateForm={setOpenCreateForm}
          reload={loadCustomers}
        />
      )}
    </div>
  );
}
