"use client";

import React, { useState, useMemo } from "react";
import { useCRM } from "@/context/CRMContext";
import {
  UserPlus,
  Search,
  Building,
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  Pencil,
  Trash2,
  Users,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { CustomerResponse } from "@/types/crm";

export default function CustomersPage() {
  const {
    customers,
    isLoading,
    isBackendConnected,
    fetchCustomers,
    setIsCustomerCreateModalOpen,
    setEditingCustomer,
    deleteCustomer,
  } = useCRM();

  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Filtered customer list by name or company
  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return customers;
    const query = searchQuery.toLowerCase().trim();
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        (c.companyName && c.companyName.toLowerCase().includes(query)) ||
        (c.email && c.email.toLowerCase().includes(query)) ||
        (c.phone && c.phone.includes(query))
    );
  }, [customers, searchQuery]);

  const handleDelete = async (customer: CustomerResponse) => {
    if (
      !window.confirm(
        `정말로 '${customer.name}' 고객 정보를 삭제하시겠습니까?`
      )
    ) {
      return;
    }

    try {
      setDeletingId(customer.id);
      await deleteCustomer(customer.id);
    } catch (err) {
      alert("고객 삭제 중 오류가 발생했습니다.");
    } finally {
      setDeletingId(null);
      setActiveMenuId(null);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 1. Header Section */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-100 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
              고객 관리
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800">
              총 {customers.length}명
            </span>
            {isBackendConnected && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                백엔드 연동됨
              </span>
            )}
            {isBackendConnected === false && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5" />
                오프라인 모드
              </span>
            )}
          </div>
          <p className="text-sm text-neutral-500 mt-1">
            등록된 고객 및 거래처 담당자 정보를 관리하고 신규 고객을 등록합니다.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => fetchCustomers()}
            disabled={isLoading}
            title="새로고침"
            className="p-2.5 rounded-xl border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
            />
          </button>
          <button
            id="btn-new-customer"
            onClick={() => setIsCustomerCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800 transition-all shadow-sm active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>신규 고객 등록</span>
          </button>
        </div>
      </header>

      {/* 2. Search and Filter Bar */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            id="input-customer-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="이름, 회사명, 이메일, 전화번호 검색..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-white focus:bg-white border border-neutral-200 rounded-xl text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-all"
          />
        </div>

        {searchQuery && (
          <div className="text-xs text-neutral-500">
            검색 결과: <span className="font-semibold text-neutral-900">{filteredCustomers.length}</span>건
            <button
              onClick={() => setSearchQuery("")}
              className="ml-2 text-neutral-400 hover:text-neutral-900 underline"
            >
              초기화
            </button>
          </div>
        )}
      </section>

      {/* 3. Customer Data Table */}
      <section className="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-sm">
        {isLoading && customers.length === 0 ? (
          <div className="p-12 text-center text-neutral-400 space-y-3">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-neutral-400" />
            <p className="text-xs">고객 데이터를 불러오는 중입니다...</p>
          </div>
        ) : filteredCustomers.length === 0 ? (
          /* Empty State */
          <div className="py-20 px-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-400 flex items-center justify-center mx-auto mb-4">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-base font-semibold text-neutral-900 mb-1">
              {searchQuery ? "검색 결과가 없습니다" : "등록된 고객이 없습니다"}
            </h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-6">
              {searchQuery
                ? `'${searchQuery}' 검색 조건과 일치하는 고객 정보를 찾을 수 없습니다.`
                : "첫 번째 고객을 등록하고 거래처와 담당자 관리를 시작해보세요."}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setIsCustomerCreateModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800 transition-all shadow-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>첫 고객 등록하기</span>
              </button>
            )}
          </div>
        ) : (
          /* Table View */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200/80 bg-neutral-50/50 text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">고객 / 담당자</th>
                  <th className="py-3.5 px-6">회사명</th>
                  <th className="py-3.5 px-6">연락처</th>
                  <th className="py-3.5 px-6">메모</th>
                  <th className="py-3.5 px-6">등록일자</th>
                  <th className="py-3.5 px-6 text-right">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-neutral-50/60 transition-colors group"
                  >
                    {/* Name with initials */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-neutral-100 text-neutral-800 font-semibold flex items-center justify-center text-xs shrink-0 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                          {customer.name.slice(0, 1)}
                        </div>
                        <div>
                          <div className="font-semibold text-neutral-900">
                            {customer.name}
                          </div>
                          <div className="text-[11px] text-neutral-400 font-mono">
                            ID: {customer.id.slice(0, 8)}...
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="py-4 px-6">
                      {customer.companyName ? (
                        <div className="flex items-center gap-1.5 text-neutral-800 font-medium">
                          <Building className="w-3.5 h-3.5 text-neutral-400" />
                          <span>{customer.companyName}</span>
                        </div>
                      ) : (
                        <span className="text-neutral-400">-</span>
                      )}
                    </td>

                    {/* Contact Info */}
                    <td className="py-4 px-6 space-y-1">
                      {customer.email && (
                        <div className="flex items-center gap-1.5 text-neutral-600">
                          <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                          <a
                            href={`mailto:${customer.email}`}
                            className="hover:text-neutral-900 hover:underline"
                          >
                            {customer.email}
                          </a>
                        </div>
                      )}
                      {customer.phone && (
                        <div className="flex items-center gap-1.5 text-neutral-600">
                          <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                          <a
                            href={`tel:${customer.phone}`}
                            className="hover:text-neutral-900 hover:underline"
                          >
                            {customer.phone}
                          </a>
                        </div>
                      )}
                      {!customer.email && !customer.phone && (
                        <span className="text-neutral-400">-</span>
                      )}
                    </td>

                    {/* Memo */}
                    <td className="py-4 px-6 max-w-xs">
                      {customer.memo ? (
                        <p
                          className="text-neutral-600 line-clamp-2 leading-relaxed"
                          title={customer.memo}
                        >
                          {customer.memo}
                        </p>
                      ) : (
                        <span className="text-neutral-400">-</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="py-4 px-6 text-neutral-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{formatDate(customer.createdAt)}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setEditingCustomer(customer)}
                          title="고객 정보 수정"
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(customer)}
                          disabled={deletingId === customer.id}
                          title="고객 삭제"
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
