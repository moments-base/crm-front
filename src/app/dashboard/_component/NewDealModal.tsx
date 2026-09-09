"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { X, Plus, UserCheck, Briefcase } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";

export interface NewDealModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSubmit?: (payload: {
    name: string;
    customerName?: string;
    companyName?: string;
    email?: string;
    phone?: string;
    memo?: string;
    stageId: string;
    expectedAmount: number;
    nextAction?: string;
    nextActionAt?: string;
    orgName?: string;
    contactName?: string;
    contactJobTitle?: string;
    industry?: string;
  }) => void;
  salesStages?: any[];
}

export function NewDealModal({
  isOpen: propIsOpen,
  onClose: propOnClose,
  onSubmit: propOnSubmit,
  salesStages: propSalesStages,
}: NewDealModalProps = {}) {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Rendered outside CRMProvider
  }

  const isOpen = propIsOpen !== undefined ? propIsOpen : (crmContext?.isNewDealModalOpen ?? false);
  const handleClose = propOnClose || (() => crmContext?.setIsNewDealModalOpen(false));
  const submitDeal = propOnSubmit || ((payload: any) => crmContext?.createDeal(payload));
  const stages = propSalesStages || crmContext?.salesStages || [];

  // 1. Backend Customer DTO Fields
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [memo, setMemo] = useState("");

  // 2. Sales Deal Fields
  const [dealName, setDealName] = useState("");
  const [stageId, setStageId] = useState(stages[0]?.id || "lead");
  const [expectedAmount, setExpectedAmount] = useState<number>(20000000);
  const [nextAction, setNextAction] = useState("");
  const [nextActionAt, setNextActionAt] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !dealName.trim()) return;

    submitDeal({
      name: dealName.trim(),
      customerName: customerName.trim(),
      companyName: companyName.trim() || undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      memo: memo.trim() || undefined,
      stageId,
      expectedAmount: Number(expectedAmount) || 0,
      nextAction: nextAction.trim() || undefined,
      nextActionAt: nextActionAt || undefined,

      // 호환성 필드
      orgName: companyName.trim() || customerName.trim(),
      contactName: customerName.trim(),
      industry: "IT/소프트웨어",
    });

    // Reset Form
    setCustomerName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setMemo("");
    setDealName("");
    setNextAction("");
    setNextActionAt("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-2xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-7 py-5 border-b border-neutral-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center font-normal shadow-2xs">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-900">
                새 고객 및 영업 딜 등록
              </h3>
              <p className="text-xs text-neutral-400 font-normal">
                고객 정보(Customer DTO)와 연계된 영업 딜을 파이프라인에 등록합니다.
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-7 space-y-5 text-xs overflow-y-auto">
          {/* Section 1: Customer Info (Backend CustomerCreateRequest) */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-100 text-neutral-800 font-medium">
              <UserCheck className="w-3.5 h-3.5 text-neutral-500" />
              <span>고객 정보 (Customer)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  고객/담당자 이름 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  회사명
                </label>
                <input
                  type="text"
                  placeholder="예: (주)넥스트소프트"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  이메일 주소
                </label>
                <input
                  type="email"
                  placeholder="예: gildong@nextsoft.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  휴대전화 번호
                </label>
                <input
                  type="tel"
                  placeholder="예: 010-1234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                고객 특이사항 및 메모
              </label>
              <textarea
                rows={2}
                placeholder="예: 제품 데모 시연 후 긍정적인 반응 보임. B2B 솔루션 도입 검토 중"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                className="w-full p-3 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          {/* Section 2: Sales Deal Info */}
          <div className="space-y-3.5 pt-2">
            <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-100 text-neutral-800 font-medium">
              <Briefcase className="w-3.5 h-3.5 text-neutral-500" />
              <span>영업 딜 정보 (Deal)</span>
            </div>

            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                딜(계약) 이름 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: 연간 엔터프라이즈 솔루션 라이선스 공급 계약"
                value={dealName}
                onChange={(e) => setDealName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  초기 단계
                </label>
                <select
                  value={stageId}
                  onChange={(e) => setStageId(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                >
                  {stages.map((s: any) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  예상 계약금액 (원)
                </label>
                <input
                  type="number"
                  step={1000000}
                  value={expectedAmount}
                  onChange={(e) => setExpectedAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
                <span className="text-[11px] text-neutral-400 font-normal block mt-1">
                  {formatCurrencyKR(expectedAmount)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  다음 행동
                </label>
                <input
                  type="text"
                  placeholder="예: 견적서 발송 및 계약 조건 협의"
                  value={nextAction}
                  onChange={(e) => setNextAction(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-normal text-neutral-600 mb-1">
                  다음 행동 예정일
                </label>
                <input
                  type="date"
                  value={nextActionAt}
                  onChange={(e) => setNextActionAt(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 flex justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 font-normal text-neutral-600 hover:text-neutral-900 rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-medium text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl transition-colors shadow-2xs"
            >
              딜 등록 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
