"use client";

import { useState } from "react";
import {
  Building2,
  CalendarDays,
  Mail,
  Phone,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import CustomerMemoSection from "./CustomerMemoSection";
import CustomerSummaryPanel from "./CustomerSummaryPanel";
import { useCustomersDetail } from "../_hook/useCustomerDetail";
import { useUpdateCustomer } from "../_hook/useUpdateCustomer";
import { useDeleteCustomer } from "../_hook/useDeleteCustomer";
import CharactorButton from "@/app/_components/CharactorButton";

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

interface CustomerDetailPanelProps {
  customerId: string;
  onClose: () => void;
  onUpdated: () => void;
}

export default function CustomerDetailPanel({
  customerId,
  onClose,
  onUpdated,
}: CustomerDetailPanelProps) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const { customer, isLoading } = useCustomersDetail({ customerId, onClose });
  const { updateCustomer, isSaving, error } = useUpdateCustomer(customerId);
  const { deleteCustomer, isDeleting, deleteError } =
    useDeleteCustomer(customerId);

  const handleDelete = async () => {
    if (!window.confirm("이 고객을 삭제하시겠습니까? 삭제한 고객은 복구할 수 없습니다.")) {
      return;
    }

    if (await deleteCustomer()) {
      await onUpdated();
      onClose();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="고객 상세 정보 닫기"
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-50 flex items-stretch pointer-events-none">
        {/* Secondary Drawer: Customer Summary Panel */}
        {isSummaryOpen && customer && (
          <div className="pointer-events-auto flex">
            <CustomerSummaryPanel
              customer={customer}
              onClose={() => setIsSummaryOpen(false)}
              onUpdated={onUpdated}
            />
          </div>
        )}

        {/* Primary Drawer: Customer Detail Panel */}
        <aside
          aria-label="고객 상세 정보"
          className="pointer-events-auto animate-slideLeft flex w-full sm:max-w-md flex-col border-l border-primary/15 bg-white shadow-2xl"
        >
        <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-sub">CUSTOMER DETAILS</p>
            <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
              {customer?.name || "고객 정보"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {isLoading && <CustomerDetailSkeleton />}

          {!isLoading && customer && (
            <div className="space-y-5 sm:space-y-6">
              <form
                className="space-y-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget);
                  const saved = await updateCustomer({
                    name: String(data.get("name") || "").trim(),
                    affiliation: String(data.get("affiliation") || "").trim(),
                    email: String(data.get("email") || "").trim(),
                    phoneNumber: String(data.get("phoneNumber") || "").trim(),
                    summary: customer.summary,
                  });
                  if (saved) onUpdated();
                }}
              >
                {/* Profile Avatar Card */}
                <div className="flex items-center gap-3.5 pt-3">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-base font-bold shadow-xs ring-2 ring-white ${getAvatarColor(
                      customer.name || "고객"
                    )}`}
                  >
                    {customer.name ? customer.name.slice(0, 1) : "고"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <input
                      name="name"
                      required
                      defaultValue={customer.name}
                      aria-label="이름"
                      className="h-8 w-full rounded-lg border border-transparent bg-transparent px-1.5 text-base font-bold text-primary outline-none hover:border-slate-200 focus:border-accent focus:bg-white"
                    />
                    <p className="px-1.5 text-xs text-slate-500">
                      고객명을 바로 수정할 수 있습니다.
                    </p>
                  </div>

                  <CharactorButton
                    label={isSummaryOpen ? "요약 닫기" : "요약 확인하기"}
                    width={64}
                    height={64}
                    onClick={() => setIsSummaryOpen((prev) => !prev)}
                  />
                </div>

                {/* Information Fields */}
                <div className="space-y-3">
                  <FieldRow
                    icon={Building2}
                    label="소속 / 회사"
                    name="affiliation"
                    defaultValue={customer.affiliation}
                  />
                  <FieldRow
                    icon={Mail}
                    label="이메일"
                    name="email"
                    type="email"
                    defaultValue={customer.email}
                  />
                  <FieldRow
                    icon={Phone}
                    label="연락처"
                    name="phoneNumber"
                    type="tel"
                    defaultValue={customer.phoneNumber}
                  />
                  <DetailRow
                    icon={CalendarDays}
                    label="등록일"
                    value={new Date(customer.createdAt).toLocaleDateString("ko-KR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  />
                </div>

                {(error || deleteError) && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700">
                    {deleteError || error}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => void handleDelete()}
                    disabled={isSaving || isDeleting}
                    aria-label="고객 삭제"
                    title="고객 삭제"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isDeleting}
                    className="h-10 flex-1 rounded-xl bg-primary px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 disabled:opacity-40"
                  >
                    {isDeleting
                      ? "삭제 중..."
                      : isSaving
                        ? "저장 중..."
                        : "고객 정보 저장"}
                  </button>
                </div>
              </form>

              {/* Memo Section */}
              <div className="border-t border-primary/10 pt-5">
                <CustomerMemoSection customerId={customer.id} />
              </div>

              <p className="break-all text-[11px] font-mono text-sub/60">
                고객 식별자: #{customer.id.slice(0, 8).toUpperCase()}
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  </>
  );
}

interface FieldRowProps {
  icon: typeof UserRound;
  label: string;
  name: string;
  defaultValue?: string;
  type?: "text" | "email" | "tel";
}

function FieldRow({ icon: Icon, label, name, defaultValue, type = "text" }: FieldRowProps) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-primary">
        <Icon className="h-3.5 w-3.5 text-sub" />
        {label}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={`${label}을(를) 입력하세요`}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
      />
    </label>
  );
}

interface DetailRowProps {
  icon: typeof UserRound;
  label: string;
  value?: string;
}

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs">
      <span className="flex items-center gap-1.5 font-semibold text-sub">
        <Icon className="h-3.5 w-3.5 text-accent" />
        {label}
      </span>
      <span className="font-bold text-primary">{value || "-"}</span>
    </div>
  );
}

function CustomerDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-label="고객 상세 정보 불러오는 중">
      <div className="flex items-center gap-3.5 rounded-2xl bg-slate-100 p-4">
        <div className="h-12 w-12 rounded-2xl bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-28 rounded bg-slate-200" />
          <div className="h-3 w-40 rounded bg-slate-200" />
        </div>
      </div>
      <div className="h-36 rounded-2xl bg-slate-100" />
      <div className="h-32 rounded-2xl bg-slate-100" />
    </div>
  );
}
