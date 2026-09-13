import { X } from "lucide-react";
import { useState } from "react";
import { useCreateCustomerForm } from "../_hook/useCreateCustomerForm";

interface CreateCustomerFormProps {
    reload: () => void;
    setOpenCreateForm: (value: boolean) => void;
}

export default function CreateCustomerForm({
    reload,
    setOpenCreateForm
}: CreateCustomerFormProps) {
    const [panelSelection, setPanelSelection] = useState({
        sales: false,
        customer: false,
    });

    const {
        isSaving,
        form,
        createCustomer,
        updateForm,
    } = useCreateCustomerForm({ callback: reload, setOpenCreateForm });

    const togglePanel = (panel: keyof typeof panelSelection) => {
        const isSelected = !panelSelection[panel];
        setPanelSelection((current) => ({ ...current, [panel]: isSelected }));

        if (panel === "sales" && !isSelected) {
            updateForm("salesStatus", undefined);
        }
    };


    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary/25 p-4 backdrop-blur-[1px]"
            onMouseDown={() => setOpenCreateForm(false)}
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-customer-title"
                className="w-full max-w-md overflow-hidden rounded-lg border border-primary/10 bg-background text-foreground shadow-2xl"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between border-b border-primary/10 px-5 py-4">
                    <div>
                        <h2 id="create-customer-title" className="text-sm font-semibold">고객 추가</h2>
                        <p className="mt-1 text-[11px] text-foreground/45">새 고객의 기본 정보를 입력하세요.</p>
                    </div>
                    <button type="button" onClick={() => setOpenCreateForm(false)} aria-label="닫기" className="grid h-7 w-7 place-items-center rounded-md text-foreground/40 transition-colors hover:bg-primary/5 hover:text-foreground">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        void createCustomer();
                    }}
                    className="space-y-4 px-5 py-5"
                >
                    <fieldset>
                        <legend className="mb-1.5 text-[11px] font-medium text-foreground/70">추가할 패널</legend>
                        <div className="grid grid-cols-2 gap-2">
                            <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-xs transition-colors ${panelSelection.sales ? "border-primary bg-primary text-primary-foreground" : "border-primary/10 hover:bg-primary/5"}`}>
                                <input
                                    type="checkbox"
                                    checked={panelSelection.sales}
                                    onChange={() => togglePanel("sales")}
                                    className="sr-only"
                                />
                                <span className={`h-2 w-2 rounded-full border ${panelSelection.sales ? "border-primary-foreground bg-primary-foreground" : "border-foreground/30"}`} />
                                영업 패널에 추가
                            </label>
                            <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-xs transition-colors ${panelSelection.customer ? "border-primary bg-primary text-primary-foreground" : "border-primary/10 hover:bg-primary/5"}`}>
                                <input
                                    type="checkbox"
                                    checked={panelSelection.customer}
                                    onChange={() => togglePanel("customer")}
                                    className="sr-only"
                                />
                                <span className={`h-2 w-2 rounded-full border ${panelSelection.customer ? "border-primary-foreground bg-primary-foreground" : "border-foreground/30"}`} />
                                고객 패널에 추가
                            </label>
                        </div>
                    </fieldset>
                    <Field label="이름 *" value={form.name} onChange={(value) => updateForm("name", value)} required />
                    <Field label="소속" value={form.companyName || ""} onChange={(value) => updateForm("companyName", value)} />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="이메일" type="email" value={form.email || ""} onChange={(value) => updateForm("email", value)} />
                        <Field label="전화번호" type="tel" value={form.phone || ""} onChange={(value) => updateForm("phone", value)} />
                    </div>
                    <label className="block text-[11px] font-medium text-foreground/70">
                        요약
                        <textarea value={form.memo || ""} onChange={(event) => updateForm("memo", event.target.value)} rows={3} placeholder="고객에 대한 요약 메모를 입력하세요" className="mt-1.5 w-full resize-none rounded-md border border-primary/10 bg-background px-3 py-2 text-xs text-foreground outline-none transition-colors placeholder:text-foreground/30 focus:border-primary/35" />
                    </label>
                    <div className="flex justify-end gap-2 border-t border-primary/10 pt-4">
                        <button type="button" onClick={() => setOpenCreateForm(false)} className="h-8 rounded-md border border-primary/10 px-3 text-xs font-medium text-foreground/65 transition-colors hover:bg-primary/5 hover:text-foreground">취소</button>
                        <button type="submit" disabled={isSaving || !form.name.trim()} className="h-8 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35">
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
        <label className="block text-[11px] font-medium text-foreground/70">
            {label}
            <input type={type} required={required} value={value} onChange={(event) => onChange(event.target.value)} className="mt-1.5 h-9 w-full rounded-md border border-primary/10 bg-background px-3 text-xs text-foreground outline-none transition-colors placeholder:text-foreground/30 focus:border-primary/35" />
        </label>
    );
}
