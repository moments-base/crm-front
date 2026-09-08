"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { Organization } from "@/types/crm";

export interface LoyalRecommendationModalProps {
  org?: Organization | null;
  onClose?: () => void;
  onPromote?: (orgId: string) => void;
}

export function LoyalRecommendationModal(props: LoyalRecommendationModalProps = {}) {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Outside CRMProvider
  }

  const loyalRecommendationOrg =
    props.org !== undefined ? props.org : crmContext?.loyalRecommendationOrg;
  const handleClose =
    props.onClose || (() => crmContext?.setLoyalRecommendationOrg?.(null));
  const handlePromote =
    props.onPromote || ((id: string) => crmContext?.promoteToLoyal?.(id));

  if (!loyalRecommendationOrg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-2xs animate-fadeIn">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden text-center p-7 space-y-5">
        <div className="w-12 h-12 mx-auto rounded-xl bg-white text-neutral-900 flex items-center justify-center border border-neutral-200">
          <Sparkles className="w-5 h-5 text-neutral-500" />
        </div>

        <div>
          <span className="text-[11px] font-normal uppercase tracking-wider text-neutral-400">
            충성 고객 승급 추천
          </span>
          <h3 className="text-base font-medium text-neutral-900 mt-1 tracking-tight">
            &lsquo;{loyalRecommendationOrg.name}&rsquo;이(가) 충성 고객 조건을 충족했습니다
          </h3>
          <p className="text-xs text-neutral-500 mt-1.5 font-normal">
            누적 구매 횟수 및 매출 조건을 모두 달성하여 VIP 충성 고객 단계로 이동할 수 있습니다.
          </p>
        </div>

        <div className="bg-white rounded-xl p-4 border border-neutral-200 text-left text-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-neutral-500 font-normal">구매 횟수 달성</span>
            <span className="font-medium text-neutral-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
              {loyalRecommendationOrg.purchaseCount}회 (기준 3회 이상)
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-500 font-normal">누적 구매 금액</span>
            <span className="font-medium text-neutral-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
              {formatCurrencyKR(loyalRecommendationOrg.totalRevenue)} (기준 3,000만원 이상)
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-1">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-xs font-normal text-neutral-600 hover:text-neutral-900 rounded-xl transition-colors"
          >
            나중에 하기
          </button>
          <button
            onClick={() => handlePromote(loyalRecommendationOrg.id)}
            className="px-4 py-2 text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl transition-colors shadow-2xs"
          >
            충성 고객으로 승급 확정
          </button>
        </div>
      </div>
    </div>
  );
}
