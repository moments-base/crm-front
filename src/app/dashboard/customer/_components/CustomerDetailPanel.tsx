"use client";

import { useState } from "react";
import {
  Building2,
  Mail,
  Phone,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import CustomerMemoSection from "./CustomerMemoSection";
import { useCustomersDetail } from "../_hook/useCustomerDetail";
import { useUpdateCustomer } from "../_hook/useUpdateCustomer";
import { useDeleteCustomer } from "../_hook/useDeleteCustomer";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";
import { updateCustomerFunnelStatus } from "@/lib/updateCustomerFunnelStatus";
import type { CustomerFunnelApiStatus } from "@/types/funnel";

const CUSTOMER_STAGES: Array<{
  value: CustomerFunnelApiStatus;
  label: string;
  description: string;
}> = [
  { value: "TEMPORARY", label: "임시", description: "아직 분류 전" },
  { value: "POTENTIAL", label: "연락", description: "첫 접점 생성" },
  { value: "INTERESTED", label: "답장", description: "고객 반응 확인" },
  { value: "ACTIVE", label: "검토", description: "도입 논의 진행" },
  { value: "LOYAL", label: "계약", description: "관계 전환 완료" },
];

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
  const [isStageSaving, setIsStageSaving] = useState(false);
  const [stageError, setStageError] = useState("");
  const { team } = useDashboard();
  const { customer, isLoading, reloadCustomer } = useCustomersDetail({
    customerId,
    onClose,
  });
  const { updateCustomer, isSaving, error } = useUpdateCustomer(customerId);
  const { deleteCustomer, isDeleting, deleteError } =
    useDeleteCustomer(customerId);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!customer) return;
    const data = new FormData(event.currentTarget);
    const saved = await updateCustomer({
      name: String(data.get("name") || "").trim(),
      affiliation: String(data.get("affiliation") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phoneNumber: String(data.get("phoneNumber") || "").trim(),
      summary: customer.summary,
    });
    if (saved) onUpdated();
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "이 고객을 삭제하시겠습니까? 삭제한 고객은 복구할 수 없습니다.",
      )
    ) {
      return;
    }

    if (await deleteCustomer()) {
      await onUpdated();
      onClose();
    }
  };

  const handleMemoChanged = async () => {
    await reloadCustomer();
    if (onUpdated) onUpdated();
  };

  const handleStageChange = async (funnelStatus: CustomerFunnelApiStatus) => {
    if (!customer || !team) return;
    setIsStageSaving(true);
    setStageError("");
    try {
      await updateCustomerFunnelStatus(customer.id, team.id, funnelStatus);
      await reloadCustomer();
      onUpdated();
    } catch {
      setStageError("관계 단계를 변경하지 못했습니다.");
    } finally {
      setIsStageSaving(false);
    }
  };

  const currentStage = customer?.funnelStatus ?? "TEMPORARY";
  const isLost = currentStage === "LOST";

  return (
    <>
      <button
        type="button"
        aria-label="고객 상세 정보 닫기"
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-50 flex items-stretch pointer-events-none">
        {/* Primary Drawer: Customer Detail Panel */}
        <aside
          aria-label="고객 상세 정보"
          className="pointer-events-auto animate-slideLeft flex h-full w-full sm:w-[500px] shrink-0 flex-col border-l border-primary/15 bg-white shadow-2xl"
        >
          {isLoading && (
            <div className="p-8">
              <CustomerDetailSkeleton />
            </div>
          )}

          {!isLoading && customer && (
            <div className="flex h-full flex-col overflow-hidden">
              <header className="flex items-start justify-between border-b border-primary/10 px-6 py-5 sm:px-7 sm:py-6">
                <div className="flex-1 mr-3">
                  <p className="text-mini font-bold tracking-wider text-sub">
                    CUSTOMER DETAILS
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
                    <input
                      name="name"
                      required
                      defaultValue={customer.name}
                      form="customer-info-form"
                      aria-label="고객명"
                      placeholder="고객명을 입력하세요"
                      className="h-8.5 w-full rounded-lg border border-transparent bg-transparent px-1.5 text-base font-bold text-primary outline-none hover:border-slate-200 focus:border-accent focus:bg-white transition-colors"
                    />
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="닫기"
                  className="grid h-8.5 w-8.5 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7 sm:py-7 space-y-6 sm:space-y-7">
                <section
                  aria-labelledby="relationship-stage-title"
                  className="px-1"
                >
                  <div
                    className="mt-4"
                    role="group"
                    aria-label="고객 관계 단계"
                  >
                    <div className="flex items-start gap-1.5">
                      {CUSTOMER_STAGES.map((stage) => {
                        const isActive = currentStage === stage.value;

                        return (
                          <button
                            key={stage.value}
                            type="button"
                            disabled={isStageSaving}
                            aria-pressed={isActive}
                            aria-label={`${stage.label}: ${stage.description}`}
                            title={`${stage.label} · ${stage.description}`}
                            onClick={() => void handleStageChange(stage.value)}
                            className="group flex min-w-0 flex-1 flex-col gap-1.5 disabled:cursor-not-allowed"
                          >
                            <span
                              className={`h-1 w-full rounded-full transition-colors duration-200 ${
                                isActive
                                  ? "bg-brand-deep"
                                  : "bg-slate-200 group-hover:bg-brand-teal/35"
                              }`}
                            />
                            <span
                              className={`text-mini font-bold transition-colors ${
                                isActive
                                  ? "text-brand-deep"
                                  : "text-slate-400 group-hover:text-brand-teal"
                              }`}
                            >
                              {stage.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        disabled={isStageSaving}
                        onClick={() =>
                          void handleStageChange(
                            isLost ? "TEMPORARY" : "LOST",
                          )
                        }
                        className={`text-mini font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                          isLost
                            ? "text-red-600 hover:text-red-700"
                            : "text-slate-400 hover:text-red-600"
                        }`}
                      >
                        {isLost ? "이탈 해제" : "이탈 처리"}
                      </button>
                    </div>
                  </div>
                  {stageError && (
                    <p
                      role="alert"
                      className="mt-2 text-mini font-semibold text-red-600"
                    >
                      {stageError}
                    </p>
                  )}
                </section>

                {/* Information Fields Form */}
                <form
                  id="customer-info-form"
                  onSubmit={handleSave}
                  className="space-y-4"
                >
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

                  {(error || deleteError) && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 text-xs text-red-700"
                    >
                      {deleteError || error}
                    </p>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => void handleDelete()}
                      disabled={isSaving || isDeleting}
                      aria-label="고객 삭제"
                      title="고객 삭제"
                      className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving || isDeleting}
                      className="h-10.5 flex-1 rounded-xl bg-primary px-4.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 disabled:opacity-40"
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
                <div className="border-t border-primary/10 pt-7">
                  <CustomerMemoSection
                    customerId={customer.id}
                    onMemoChanged={handleMemoChanged}
                  />
                </div>
              </div>
            </div>
          )}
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

function FieldRow({
  icon: Icon,
  label,
  name,
  defaultValue,
  type = "text",
}: FieldRowProps) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
        <Icon className="h-3.5 w-3.5 text-sub" />
        {label}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={`${label}을(를) 입력하세요`}
        className="h-10.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
      />
    </label>
  );
}

function CustomerDetailSkeleton() {
  return (
    <div
      className="animate-pulse space-y-5"
      aria-label="고객 상세 정보 불러오는 중"
    >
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
