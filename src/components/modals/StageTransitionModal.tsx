"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import {
  X,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";

export function StageTransitionModal() {
  const {
    pendingTransition,
    setPendingTransition,
    executeDealTransition,
    getOrgById,
    contacts,
  } = useCRM();

  const [proposalAmount, setProposalAmount] = useState<number>(20000000);
  const [proposalContent, setProposalContent] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [nextActionAt, setNextActionAt] = useState("");

  const [expectedCloseDate, setExpectedCloseDate] = useState("");
  const [decisionMaker, setDecisionMaker] = useState("");
  const [probability, setProbability] = useState<number>(70);

  const [actualAmount, setActualAmount] = useState<number>(20000000);
  const [contractDate, setContractDate] = useState("");
  const [serviceStartDate, setServiceStartDate] = useState("");
  const [serviceEndDate, setServiceEndDate] = useState("");
  const [productName, setProductName] = useState("연간 B2B 엔터프라이즈 라이선스");

  const [backwardReason, setBackwardReason] = useState("고객 요구사항 재확인");
  const [customReason, setCustomReason] = useState("");

  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (pendingTransition) {
      const { deal } = pendingTransition;
      const todayStr = new Date().toISOString().split("T")[0];
      const nextWeekStr = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
      const nextYearStr = new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0];

      setProposalAmount(deal.expectedAmount || 20000000);
      setActualAmount(deal.expectedAmount || 20000000);
      setNextAction(deal.nextAction || "제안서 피드백 확인");
      setNextActionAt(nextWeekStr);
      setExpectedCloseDate(deal.expectedCloseDate || nextWeekStr);
      setContractDate(todayStr);
      setServiceStartDate(todayStr);
      setServiceEndDate(nextYearStr);
      setFormError("");
    }
  }, [pendingTransition]);

  if (!pendingTransition) return null;

  const { deal, targetStage, fromStage, isBackward, isSkip } = pendingTransition;
  const org = getOrgById(deal.organizationId);

  const handleClose = () => {
    setPendingTransition(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const extraData: Record<string, any> = {};
    let finalReason = undefined;

    if (isBackward) {
      finalReason =
        backwardReason === "기타" ? customReason || "기타 사유" : backwardReason;
      executeDealTransition(deal.id, targetStage.id, extraData, finalReason);
      return;
    }

    if (targetStage.id === "proposal") {
      if (!proposalAmount || proposalAmount <= 0) {
        setFormError("예상 계약금액을 올바르게 입력해 주세요.");
        return;
      }
      if (!nextAction.trim()) {
        setFormError("다음 행동을 입력해 주세요.");
        return;
      }
      if (!nextActionAt) {
        setFormError("다음 행동 예정일을 선택해 주세요.");
        return;
      }
      extraData.expectedAmount = proposalAmount;
      extraData.proposalContent = proposalContent;
      extraData.nextAction = nextAction;
      extraData.nextActionAt = nextActionAt;
    } else if (targetStage.id === "negotiation") {
      if (!expectedCloseDate) {
        setFormError("예상 계약일을 선택해 주세요.");
        return;
      }
      extraData.expectedCloseDate = expectedCloseDate;
      extraData.decisionMaker = decisionMaker;
      extraData.probability = probability / 100;
      extraData.nextAction = "최종 계약서 날인 및 조율";
      extraData.nextActionAt = expectedCloseDate;
    } else if (targetStage.id === "won") {
      if (!actualAmount || actualAmount <= 0) {
        setFormError("실제 계약금액을 올바르게 입력해 주세요.");
        return;
      }
      if (!contractDate) {
        setFormError("계약 체결일을 선택해 주세요.");
        return;
      }
      extraData.actualAmount = actualAmount;
      extraData.contractDate = contractDate;
      extraData.contractStartedAt = serviceStartDate;
      extraData.contractEndedAt = serviceEndDate;
      extraData.productName = productName;
    }

    executeDealTransition(deal.id, targetStage.id, extraData, finalReason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-2xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-7 py-5 border-b border-neutral-100 flex items-center justify-between">
          <div>
            <span className="text-xs font-normal text-neutral-400">
              {org?.name || "고객사"} · 파이프라인 단계 이동
            </span>
            <h3 className="text-base font-medium text-neutral-900 flex items-center gap-2.5 mt-1">
              <span>{fromStage.name}</span>
              <span className="text-neutral-300">→</span>
              <span className="text-neutral-900 underline decoration-1 underline-offset-4">
                {targetStage.name}
              </span>
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-7 overflow-y-auto space-y-6">
          {formError && (
            <div className="p-3.5 rounded-xl bg-white border border-rose-200 text-xs font-normal text-rose-600 flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {isSkip && !isBackward && (
            <div className="p-4 rounded-xl bg-white border border-neutral-200 text-xs text-neutral-600 space-y-1">
              <div className="font-medium text-neutral-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-neutral-500" />
                <span>중간 단계를 건너뛰어 이동합니다</span>
              </div>
              <p className="font-normal text-neutral-500">
                {fromStage.name}에서 {targetStage.name}(으)로 바로 이동합니다. 건너뛴 단계는 전환율 통계에 별도 계산됩니다.
              </p>
            </div>
          )}

          {/* Backward Case */}
          {isBackward && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white border border-neutral-200 text-xs text-neutral-600 font-normal">
                딜을 이전 단계인 <span className="font-medium text-neutral-900">{targetStage.name}</span>(으)로 되돌립니다.
                데이터는 보존되며 새로운 단계 이동 이력으로 기록됩니다.
              </div>

              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-2">
                  되돌리는 사유 (선택)
                </label>
                <div className="space-y-1.5">
                  {[
                    "고객 요구사항 재확인",
                    "예산 미확정",
                    "담당자 변경",
                    "제안 내용 재작성",
                    "기타",
                  ].map((reason) => (
                    <label
                      key={reason}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 cursor-pointer text-xs font-normal text-neutral-700 bg-white"
                    >
                      <input
                        type="radio"
                        name="backwardReason"
                        value={reason}
                        checked={backwardReason === reason}
                        onChange={(e) => setBackwardReason(e.target.value)}
                        className="text-neutral-900 focus:ring-neutral-900"
                      />
                      <span>{reason}</span>
                    </label>
                  ))}
                </div>

                {backwardReason === "기타" && (
                  <input
                    type="text"
                    placeholder="직접 사유 입력..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    className="mt-2 w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                )}
              </div>
            </div>
          )}

          {/* Proposal Form */}
          {!isBackward && targetStage.id === "proposal" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  예상 계약금액 (원) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step={1000000}
                    required
                    value={proposalAmount}
                    onChange={(e) => setProposalAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-normal text-neutral-500">
                    {formatCurrencyKR(proposalAmount)}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  제안 내용
                </label>
                <textarea
                  rows={2}
                  placeholder="예: 연간 2,000만원 표준 라이선스 + 온보딩 패키지"
                  value={proposalContent}
                  onChange={(e) => setProposalContent(e.target.value)}
                  className="w-full p-3 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    다음 행동 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="예: 9월 12일 제안 피드백 확인"
                    value={nextAction}
                    onChange={(e) => setNextAction(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    다음 행동 예정일 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={nextActionAt}
                    onChange={(e) => setNextActionAt(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Negotiation Form */}
          {!isBackward && targetStage.id === "negotiation" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  예상 계약일 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={expectedCloseDate}
                  onChange={(e) => setExpectedCloseDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  의사결정권자
                </label>
                <input
                  type="text"
                  placeholder="예: 박대표 (대표이사)"
                  value={decisionMaker}
                  onChange={(e) => setDecisionMaker(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  계약 가능성 ({probability}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={95}
                  step={5}
                  value={probability}
                  onChange={(e) => setProbability(Number(e.target.value))}
                  className="w-full accent-neutral-900"
                />
                <div className="flex justify-between text-[11px] text-neutral-400 mt-1 font-normal">
                  <span>보수적 (30%)</span>
                  <span className="text-neutral-900 font-normal">현재 {probability}%</span>
                  <span>확실시 (90%)</span>
                </div>
              </div>
            </div>
          )}

          {/* Won / First Purchase Form */}
          {!isBackward && targetStage.id === "won" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white border border-neutral-200 text-xs text-neutral-700 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-neutral-900">첫 구매 완료 시 자동 처리:</span>
                  <p className="mt-0.5 text-neutral-500 font-normal">
                    딜이 성공(Won)으로 확정되며, 고객사가 <span className="font-medium text-neutral-900">고객 퍼널의 &lsquo;신규 고객&rsquo;</span>
                    으로 자동 이관되어 온보딩 프로세스가 시작됩니다.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  구매 상품명 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    실제 계약금액 (원) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    step={1000000}
                    required
                    value={actualAmount}
                    onChange={(e) => setActualAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                  <span className="text-[11px] text-neutral-500 font-normal block mt-1">
                    {formatCurrencyKR(actualAmount)}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    계약 체결일 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={contractDate}
                    onChange={(e) => setContractDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    서비스 시작일
                  </label>
                  <input
                    type="date"
                    value={serviceStartDate}
                    onChange={(e) => setServiceStartDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    계약 종료일 (갱신 기준)
                  </label>
                  <input
                    type="date"
                    value={serviceEndDate}
                    onChange={(e) => setServiceEndDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-normal focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-5 border-t border-neutral-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-xs font-normal text-neutral-600 hover:text-neutral-900 rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl transition-colors"
            >
              {targetStage.id === "won" ? "첫 구매 완료 및 고객 이관" : "이동 완료"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
