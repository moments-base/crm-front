"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { X, Plus } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";

export interface NewDealModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSubmit?: (payload: {
    name: string;
    orgName: string;
    industry?: string;
    stageId: string;
    expectedAmount: number;
    nextAction?: string;
    nextActionAt?: string;
    contactName?: string;
    contactJobTitle?: string;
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

  const [orgName, setOrgName] = useState("");
  const [industry, setIndustry] = useState("이커머스/유통");
  const [dealName, setDealName] = useState("");
  const [stageId, setStageId] = useState(stages[0]?.id || "lead");
  const [expectedAmount, setExpectedAmount] = useState<number>(15000000);
  const [contactName, setContactName] = useState("");
  const [contactJobTitle, setContactJobTitle] = useState("대표이사");
  const [nextAction, setNextAction] = useState("");
  const [nextActionAt, setNextActionAt] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !dealName.trim()) return;

    submitDeal({
      orgName: orgName.trim(),
      industry,
      name: dealName.trim(),
      stageId,
      expectedAmount: Number(expectedAmount) || 0,
      contactName: contactName.trim() || undefined,
      contactJobTitle,
      nextAction: nextAction.trim() || undefined,
      nextActionAt: nextActionAt || undefined,
    });

    setOrgName("");
    setDealName("");
    setContactName("");
    setNextAction("");
    setNextActionAt("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-2xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden">
        {/* Header */}
        <div className="px-7 py-5 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-900 flex items-center justify-center font-normal">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-900">
                새 리드 / 영업 기회 등록
              </h3>
              <p className="text-xs text-neutral-400 font-normal">
                고객사 정보와 영업 딜을 즉시 파이프라인에 추가합니다.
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
        <form onSubmit={handleSubmit} className="p-7 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                고객사명 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: (주)알파소프트"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>

            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                산업군
              </label>
              <input
                type="text"
                placeholder="예: SaaS / 클라우드"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-normal text-neutral-600 mb-1">
              딜(계약) 이름 <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="예: 연간 엔터프라이즈 솔루션 공급 계약"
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
              <div className="relative">
                <input
                  type="number"
                  step={1000000}
                  value={expectedAmount}
                  onChange={(e) => setExpectedAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>
              <span className="text-[11px] text-neutral-400 font-normal block mt-1">
                {formatCurrencyKR(expectedAmount)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                담당자 이름
              </label>
              <input
                type="text"
                placeholder="예: 홍길동"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>

            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                담당자 직함
              </label>
              <input
                type="text"
                placeholder="예: 대표이사 / 사업총괄"
                value={contactJobTitle}
                onChange={(e) => setContactJobTitle(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-normal text-neutral-600 mb-1">
                다음 행동
              </label>
              <input
                type="text"
                placeholder="예: 회사소개서 발송 및 전화"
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

          <div className="pt-4 border-t border-neutral-100 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 font-normal text-neutral-600 hover:text-neutral-900 rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 font-normal text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl transition-colors"
            >
              딜 등록 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
