"use client";

import { Building2, CalendarDays, Mail, Phone, Trash2, UserRound, X } from "lucide-react";
import CustomerMemoSection from "./CustomerMemoSection";
import { useCustomersDetail } from "../_hook/useCustomerDetail";
import { useUpdateCustomer } from "../_hook/useUpdateCustomer";
import { useDeleteCustomer } from "../_hook/useDeleteCustomer";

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
        className="animate-fadeIn fixed inset-0 z-40 bg-primary/10"
        onClick={onClose}
      />
      <aside
        aria-label="고객 상세 정보"
        className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-primary/10 bg-background text-foreground shadow-2xl"
      >
        <header className="flex items-start justify-between border-b border-primary/10 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium text-foreground/45">고객 상세 정보</p>
            <h2 className="mt-1 text-lg font-semibold">고객 정보</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-md text-foreground/40 hover:bg-primary/5 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {isLoading && <CustomerDetailSkeleton />}

          {!isLoading && customer && (
            <div className="space-y-6">
              <form
                className="space-y-6"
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
                <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                  {customer.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <input
                    name="name"
                    required
                    defaultValue={customer.name}
                    aria-label="이름"
                    className="h-8 w-full rounded-md border border-transparent bg-transparent px-2 text-base font-semibold outline-none hover:border-primary/10 focus:border-primary/30"
                  />
                  <p className="mt-0.5 truncate text-xs text-foreground/45">
                    고객 정보를 수정한 뒤 저장하세요.
                  </p>
                </div>
                </div>

                <section className="rounded-lg border border-primary/10">
                  <FieldRow icon={Building2} label="소속" name="affiliation" defaultValue={customer.affiliation} />
                  <FieldRow icon={Mail} label="이메일" name="email" type="email" defaultValue={customer.email} />
                  <FieldRow icon={Phone} label="전화번호" name="phoneNumber" type="tel" defaultValue={customer.phoneNumber} />
                  <DetailRow
                    icon={CalendarDays}
                    label="등록일"
                    value={new Date(customer.createdAt).toLocaleDateString("ko-KR")}
                  />
                </section>

                {(error || deleteError) && (
                  <p role="alert" className="text-xs text-red-600">
                    {deleteError || error}
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleDelete()}
                    disabled={isSaving || isDeleting}
                    aria-label="고객 삭제"
                    title="고객 삭제"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-red-100 text-red-500 transition-colors hover:bg-red-50 disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isDeleting}
                    className="h-9 flex-1 rounded-md bg-primary text-xs font-medium text-primary-foreground disabled:opacity-40"
                  >
                    {isDeleting
                      ? "삭제 중..."
                      : isSaving
                        ? "저장 중..."
                        : "고객 정보 저장"}
                  </button>
                </div>
              </form>

              <CustomerMemoSection customerId={customer.id} />
              <p className="break-all text-[10px] text-foreground/30">고객 ID: {customer.id}</p>
            </div>
          )}
        </div>
      </aside>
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
    <label className="flex min-h-12 items-center gap-3 border-b border-primary/10 px-4 last:border-b-0">
      <Icon className="h-4 w-4 shrink-0 text-foreground/35" />
      <span className="w-16 shrink-0 text-xs text-foreground/45">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="h-8 min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-2 text-[13px] outline-none hover:border-primary/10 focus:border-primary/30"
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
    <div className="flex min-h-12 items-center gap-3 border-b border-primary/10 px-4 last:border-b-0">
      <Icon className="h-4 w-4 shrink-0 text-foreground/35" />
      <span className="w-16 shrink-0 text-xs text-foreground/45">{label}</span>
      <span className="min-w-0 truncate text-[13px]">{value || "-"}</span>
    </div>
  );
}

function CustomerDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="고객 상세 정보 불러오는 중">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-primary/10" />
        <div className="space-y-2">
          <div className="h-4 w-28 rounded bg-primary/10" />
          <div className="h-3 w-20 rounded bg-primary/5" />
        </div>
      </div>
      <div className="h-48 rounded-lg bg-primary/5" />
      <div className="h-32 rounded-lg bg-primary/5" />
    </div>
  );
}
