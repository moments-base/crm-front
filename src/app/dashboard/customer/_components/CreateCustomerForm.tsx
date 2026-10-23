"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useCreateCustomerForm } from "../_hook/useCreateCustomerForm";

interface CreateCustomerFormProps {
  reload: () => void;
  setOpenCreateForm: (value: boolean) => void;
}

export default function CreateCustomerForm({
  reload,
  setOpenCreateForm,
}: CreateCustomerFormProps) {
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const { isSaving, form, createCustomer, updateForm } = useCreateCustomerForm({
    callback: reload,
    setOpenCreateForm,
  });

  const hasDetailedInfo = Boolean(
    form.affiliation?.trim() || form.email?.trim() || form.phoneNumber?.trim(),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[2px] animate-in fade-in duration-200"
      onMouseDown={() => setOpenCreateForm(false)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-customer-title"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-2xl transition-all"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <header className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-mini font-bold tracking-wider text-sub">
              CUSTOMER REGISTRATION
            </p>
            <h2
              id="create-customer-title"
              className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg"
            >
              새 고객 등록
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpenCreateForm(false)}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Form Body */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void createCustomer();
          }}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
            {/* 고객명 (필수) */}
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-primary">
                고객명 <span className="font-bold text-highlight">*</span>
              </span>
              <input
                type="text"
                required
                autoFocus
                value={form.name}
                onChange={(event) => updateForm("name", event.target.value)}
                placeholder="고객 또는 담당자 이름 (예: 박모니)"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>

            {/* 세부 정보 펼치기 / 접기 버튼 (박스 없는 플랫 스타일) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-primary"
              >
                {showDetails ? (
                  <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                )}
                <span>
                  {showDetails ? "세부 정보 접기" : "세부 정보 추가 (선택)"}
                </span>
                {hasDetailedInfo && !showDetails && (
                  <span className="ml-1 rounded-md bg-sub/10 px-1.5 py-0.5 text-mini font-bold text-sub">
                    작성 중
                  </span>
                )}
              </button>

              {/* 세부 정보 영역 */}
              {showDetails && (
                <div className="mt-3 space-y-3.5 border-t border-slate-100 pt-3.5 animate-in fade-in-50 duration-150">
                  <Field
                    label="소속 / 회사"
                    value={form.affiliation || ""}
                    onChange={(value) => updateForm("affiliation", value)}
                    placeholder="예: 미니스튜디오"
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="연락처"
                      type="tel"
                      value={form.phoneNumber || ""}
                      onChange={(value) => updateForm("phoneNumber", value)}
                      placeholder="010-1234-5678"
                    />
                    <Field
                      label="이메일"
                      type="email"
                      value={form.email || ""}
                      onChange={(value) => updateForm("email", value)}
                      placeholder="user@example.com"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3.5 sm:px-6 sm:py-4">
            <button
              type="button"
              onClick={() => setOpenCreateForm(false)}
              className="h-9 rounded-xl border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSaving || !form.name.trim()}
              className="h-9 rounded-xl bg-primary px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40 active:scale-95"
            >
              {isSaving ? "등록 중..." : "고객 등록"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-primary">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </label>
  );
}
