"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Building2,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  UserRound,
  X,
} from "lucide-react";
import apiCaller from "@/lib/apiCaller";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import type { CustomerCreateRequest, CustomerResponse } from "@/types/crm";

type CustomerApiResponse =
  | CustomerResponse[]
  | { data?: CustomerResponse[]; content?: CustomerResponse[] };

const emptyForm: CustomerCreateRequest = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  memo: "",
};

function getCustomers(response: CustomerApiResponse): CustomerResponse[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.content ?? [];
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<CustomerResponse[]>(INITIAL_CUSTOMERS);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CustomerCreateRequest>(emptyForm);

  const loadCustomers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiCaller.get<CustomerApiResponse>("/api/customers");
      setCustomers(getCustomers(response));
      setIsOffline(false);
    } catch {
      setCustomers(INITIAL_CUSTOMERS);
      setIsOffline(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(() => void loadCustomers());
  }, []);

  const filteredCustomers = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return customers;
    return customers.filter((customer) =>
      [customer.name, customer.companyName, customer.email, customer.phone]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(keyword)),
    );
  }, [customers, query]);

  const createCustomer = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) return;

    setIsSaving(true);
    setError(null);
    try {
      const created = await apiCaller.post<CustomerResponse, CustomerCreateRequest>(
        "/api/customers",
        { ...form, name: form.name.trim() },
      );
      setCustomers((current) => [created, ...current]);
      setForm(emptyForm);
      setIsCreateOpen(false);
      setIsOffline(false);
    } catch {
      setError("고객을 저장하지 못했습니다. 백엔드 연결 상태를 확인해 주세요.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-950">
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium text-neutral-500">Customers</p>
            <h1 className="text-3xl font-bold tracking-tight">고객</h1>
            <p className="mt-2 text-sm text-neutral-500">고객 정보와 연락처를 한곳에서 관리하세요.</p>
          </div>
          <div className="flex items-center gap-2">
            {isOffline && (
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                샘플 데이터 표시 중
              </span>
            )}
            <button
              type="button"
              onClick={() => void loadCustomers()}
              disabled={isLoading}
              aria-label="고객 목록 새로고침"
              className="rounded-xl border border-neutral-200 bg-white p-2.5 text-neutral-500 hover:text-neutral-950 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              <Plus className="h-4 w-4" /> 신규 고객
            </button>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between gap-4">
          <label className="relative block w-full max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="이름, 회사, 이메일, 전화번호 검색"
              className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-neutral-950"
            />
          </label>
          <p className="shrink-0 text-sm text-neutral-500">총 {filteredCustomers.length}명</p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          {filteredCustomers.length === 0 && !isLoading ? (
            <div className="px-6 py-20 text-center">
              <UserRound className="mx-auto mb-4 h-9 w-9 text-neutral-300" />
              <h2 className="font-semibold">고객이 없습니다</h2>
              <p className="mt-1 text-sm text-neutral-500">첫 고객을 등록해 보세요.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">고객</th>
                    <th className="px-6 py-4 font-semibold">회사</th>
                    <th className="px-6 py-4 font-semibold">연락처</th>
                    <th className="px-6 py-4 font-semibold">메모</th>
                    <th className="px-6 py-4 font-semibold">등록일</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-neutral-50/70">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 font-semibold text-white">
                            {customer.name.slice(0, 1)}
                          </span>
                          <span className="font-semibold">{customer.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-neutral-600">
                        <span className="inline-flex items-center gap-2"><Building2 className="h-4 w-4 text-neutral-400" />{customer.companyName || "-"}</span>
                      </td>
                      <td className="space-y-1 px-6 py-5 text-neutral-600">
                        {customer.email && <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" />{customer.email}</div>}
                        {customer.phone && <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" />{customer.phone}</div>}
                        {!customer.email && !customer.phone && "-"}
                      </td>
                      <td className="max-w-xs truncate px-6 py-5 text-neutral-500">{customer.memo || "-"}</td>
                      <td className="px-6 py-5 text-neutral-500">{new Date(customer.createdAt).toLocaleDateString("ko-KR")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4" onMouseDown={() => setIsCreateOpen(false)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
            <div className="mb-6 flex items-start justify-between">
              <div><h2 className="text-xl font-bold">신규 고객 등록</h2><p className="mt-1 text-sm text-neutral-500">고객의 기본 정보를 입력해 주세요.</p></div>
              <button type="button" onClick={() => setIsCreateOpen(false)} className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-100"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={createCustomer} className="space-y-4">
              <Field label="이름 *" value={form.name} onChange={(value) => setForm({ ...form, name: value })} required />
              <Field label="회사명" value={form.companyName || ""} onChange={(value) => setForm({ ...form, companyName: value })} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="이메일" type="email" value={form.email || ""} onChange={(value) => setForm({ ...form, email: value })} />
                <Field label="전화번호" type="tel" value={form.phone || ""} onChange={(value) => setForm({ ...form, phone: value })} />
              </div>
              <label className="block text-sm font-medium">메모<textarea value={form.memo || ""} onChange={(event) => setForm({ ...form, memo: event.target.value })} rows={3} className="mt-2 w-full resize-none rounded-xl border border-neutral-200 px-3 py-2.5 outline-none focus:border-neutral-950" /></label>
              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsCreateOpen(false)} className="rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold">취소</button>
                <button disabled={isSaving || !form.name.trim()} className="rounded-xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40">{isSaving ? "저장 중..." : "고객 저장"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input type={type} required={required} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-neutral-200 px-3 py-2.5 outline-none focus:border-neutral-950" />
    </label>
  );
}
