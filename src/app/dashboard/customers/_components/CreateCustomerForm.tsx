import { X } from "lucide-react";
import { useCreateCustomerForm } from "../_hook/useCreateCustomerForm";

interface CreateCustomerFormProps {
  reload: () => void;
  setOpenCreateForm: (value: boolean) => void;
}

export default function CreateCustomerForm({
  reload,
  setOpenCreateForm
}: CreateCustomerFormProps) {

  const {
    isSaving,
    error,
    form,
    createCustomer,
    updateForm,
  } = useCreateCustomerForm({ callback: reload, setOpenCreateForm });

  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/35 p-4"
      onMouseDown={() => setOpenCreateForm(false)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-customer-title"
        className="w-full max-w-lg rounded-2xl bg-background p-6 text-foreground shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 id="create-customer-title" className="text-xl font-bold">신규 고객 등록</h2>
            <p className="mt-1 text-sm text-foreground/50">고객의 기본 정보를 입력해 주세요.</p>
          </div>
          <button type="button" onClick={() => setOpenCreateForm(false)} aria-label="닫기" className="rounded-lg p-2 text-foreground/40 hover:bg-primary/5 hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void createCustomer();
          }}
          className="space-y-4"
        >
          <Field label="이름 *" value={form.name} onChange={(value) => updateForm("name", value)} required />
          <Field label="회사명" value={form.companyName || ""} onChange={(value) => updateForm("companyName", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="이메일" type="email" value={form.email || ""} onChange={(value) => updateForm("email", value)} />
            <Field label="전화번호" type="tel" value={form.phone || ""} onChange={(value) => updateForm("phone", value)} />
          </div>
          <label className="block text-sm font-medium">
            메모
            <textarea value={form.memo || ""} onChange={(event) => updateForm("memo", event.target.value)} rows={3} className="mt-2 w-full resize-none rounded-xl border border-primary/10 px-3 py-2.5 outline-none focus:border-primary" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpenCreateForm(false)} className="rounded-xl border border-primary/10 px-4 py-2.5 text-sm font-semibold hover:bg-primary/5">취소</button>
            <button type="submit" disabled={isSaving || !form.name.trim()} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-40">
              {isSaving ? "저장 중..." : "고객 저장"}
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
}

function Field({ label, value, onChange, type = "text", required = false }: FieldProps) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input type={type} required={required} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-primary/10 px-3 py-2.5 outline-none focus:border-primary" />
    </label>
  );
}
