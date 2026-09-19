"use client";

import { X } from "lucide-react";
import { useCreateCustomerForm } from "../_hook/useCreateCustomerForm";

interface CreateCustomerFormProps {
  reload: () => void;
  setOpenCreateForm: (value: boolean) => void;
}

export default function CreateCustomerForm({
  reload,
  setOpenCreateForm,
}: CreateCustomerFormProps) {
  const {
    isSaving,
    form,
    createCustomer,
    updateForm,
  } = useCreateCustomerForm({ callback: reload, setOpenCreateForm });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[1px]"
      onMouseDown={() => setOpenCreateForm(false)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-customer-title"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#224248]/15 bg-white text-slate-800 shadow-2xl transition-all"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between border-b border-[#224248]/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-[#325E6A]">CUSTOMER REGISTRATION</p>
            <h2 id="create-customer-title" className="mt-0.5 text-base font-bold text-[#224248] sm:mt-1 sm:text-lg">
              새 고객 등록
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpenCreateForm(false)}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void createCustomer();
          }}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-5 sm:space-y-4 sm:px-6 sm:py-6">
            <Field
              label="고객명"
              value={form.name}
              onChange={(value) => updateForm("name", value)}
              placeholder="예: 홍길동"
              required
            />

            <Field
              label="소속 / 회사"
              value={form.affiliation || ""}
              onChange={(value) => updateForm("affiliation", value)}
              placeholder="예: 주식회사 모먼트"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="이메일"
                type="email"
                value={form.email || ""}
                onChange={(value) => updateForm("email", value)}
                placeholder="user@example.com"
              />
              <Field
                label="연락처"
                type="tel"
                value={form.phoneNumber || ""}
                onChange={(value) => updateForm("phoneNumber", value)}
                placeholder="010-1234-5678"
              />
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-[#224248]">
                고객 메모 / 요약
              </span>
              <textarea
                value={form.summary || ""}
                onChange={(event) => updateForm("summary", event.target.value)}
                rows={3}
                placeholder="고객의 특징이나 첫 상담 메모를 입력하세요."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#44A1A4]"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#224248]/10 px-5 py-3.5 sm:px-6 sm:py-4">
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
              className="h-9 rounded-xl bg-[#224248] px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-[#1a3338] disabled:cursor-not-allowed disabled:opacity-40"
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
  required?: boolean;
  placeholder?: string;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#224248]">
        {label}
        {required && <span className="ml-0.5 font-bold text-[#FF9A00]">*</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#44A1A4]"
      />
    </label>
  );
}
