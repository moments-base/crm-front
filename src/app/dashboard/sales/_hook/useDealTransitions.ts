"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Deal,
  StageTransition,
  Purchase,
  Activity,
  Organization,
  PipelineStage,
  StageTransitionExtraData,
  CustomerResponse,
} from "@/types/crm";
import { apiCaller } from "@/lib/apiCaller";

export interface UndoState {
  dealId: string;
  fromStageId: string;
  toStageId: string;
  dealName: string;
  orgName: string;
  timestamp: number;
}

export interface PendingTransition {
  deal: Deal;
  targetStage: PipelineStage;
  isBackward: boolean;
  isSkip: boolean;
  fromStage: PipelineStage;
}

export interface UseDealTransitionsParams {
  deals: Deal[];
  salesStages: PipelineStage[];
  getOrgById: (id?: string) => Organization | undefined;
  getCustomerById?: (id?: string) => CustomerResponse | undefined;
  setDeals: React.Dispatch<React.SetStateAction<Deal[]>>;
  setTransitions: React.Dispatch<React.SetStateAction<StageTransition[]>>;
  setPurchases: React.Dispatch<React.SetStateAction<Purchase[]>>;
  setOrganizations: React.Dispatch<React.SetStateAction<Organization[]>>;
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  setIsBackendConnected?: (connected: boolean) => void;
}

export function useDealTransitions({
  deals,
  salesStages,
  getOrgById,
  getCustomerById,
  setDeals,
  setTransitions,
  setPurchases,
  setOrganizations,
  setActivities,
  setIsBackendConnected,
}: UseDealTransitionsParams) {
  const [pendingTransition, setPendingTransition] = useState<PendingTransition | null>(null);
  const [undoState, setUndoState] = useState<UndoState | null>(null);

  // Auto-dismiss undo state
  useEffect(() => {
    if (undoState) {
      const timer = setTimeout(() => setUndoState(null), 7000);
      return () => clearTimeout(timer);
    }
  }, [undoState]);

  // Execute Transition and sync with Backend API
  const executeDealTransition = useCallback(
    (
      dealId: string,
      targetStageId: string,
      extraData?: StageTransitionExtraData,
      reason?: string
    ) => {
      const deal = deals.find((d) => d.id === dealId);
      if (!deal) return;

      const fromStageId = deal.stageId;
      const toStage = salesStages.find((s) => s.id === targetStageId);
      const org = getOrgById(deal.organizationId);

      const now = new Date().toISOString();
      const prevEntered = new Date(deal.enteredCurrentStageAt).getTime();
      const durationSeconds = Math.max(0, Math.floor((Date.now() - prevEntered) / 1000));

      // 1. Create Transition Record locally
      const newTransition: StageTransition = {
        id: `trans-${Date.now()}`,
        entityType: "deal",
        entityId: deal.id,
        fromStageId,
        toStageId: targetStageId,
        changedBy: "김민우 (대표)",
        changedAt: now,
        durationInPreviousStageSeconds: durationSeconds,
        reason,
        extraData,
      };

      setTransitions((prev) => [newTransition, ...prev]);

      // 2. Update Deal State locally
      const isWon = targetStageId === "won";
      const updatedDeal: Deal = {
        ...deal,
        stageId: targetStageId,
        status: isWon ? "won" : deal.status,
        enteredCurrentStageAt: now,
        updatedAt: now,
        version: deal.version + 1,
        expectedAmount:
          extraData?.expectedAmount !== undefined
            ? Number(extraData.expectedAmount)
            : deal.expectedAmount,
        probability:
          extraData?.probability !== undefined
            ? Number(extraData.probability)
            : toStage?.defaultProbability ?? deal.probability,
        expectedCloseDate: extraData?.expectedCloseDate || deal.expectedCloseDate,
        actualAmount: isWon
          ? extraData?.actualAmount
            ? Number(extraData.actualAmount)
            : deal.expectedAmount
          : deal.actualAmount,
        closedAt: isWon ? now : deal.closedAt,
        nextAction: extraData?.nextAction !== undefined ? extraData.nextAction : deal.nextAction,
        nextActionAt: extraData?.nextActionAt !== undefined ? extraData.nextActionAt : deal.nextActionAt,
      };

      setDeals((prev) => prev.map((d) => (d.id === dealId ? updatedDeal : d)));

      // 3. Automated Dual Funnel Handling: If Won, promote Organization to Customer
      if (isWon && org) {
        const contractAmount = extraData?.actualAmount
          ? Number(extraData.actualAmount)
          : deal.expectedAmount || 20000000;
        const productName = extraData?.productName || "엔터프라이즈 솔루션 라이선스";

        const newPurchase: Purchase = {
          id: `pur-${Date.now()}`,
          organizationId: org.id,
          dealId: deal.id,
          productName,
          amount: contractAmount,
          purchasedAt: extraData?.contractDate || now,
          contractStartedAt: extraData?.contractStartedAt || now,
          contractEndedAt: extraData?.contractEndedAt,
          renewalExpectedAt: extraData?.contractEndedAt,
          type: "first_purchase",
        };
        setPurchases((prev) => [newPurchase, ...prev]);

        setOrganizations((prev) =>
          prev.map((o) =>
            o.id === org.id
              ? {
                  ...o,
                  lifecycleStage: "customer",
                  customerStage: "new",
                  healthStatus: "normal",
                  totalRevenue: o.totalRevenue + contractAmount,
                  purchaseCount: o.purchaseCount + 1,
                  lastPurchaseAt: now,
                  renewalExpectedAt: extraData?.contractEndedAt,
                  updatedAt: now,
                }
              : o
          )
        );

        const onboardingActivity: Activity = {
          id: `act-${Date.now()}`,
          organizationId: org.id,
          dealId: deal.id,
          type: "contract",
          direction: "outbound",
          subject: `첫 구매 계약 체결 완료 (${productName})`,
          content: `실제 계약금액 ${contractAmount.toLocaleString()}원. 고객 퍼널 '신규 고객'으로 자동 전환되었습니다.`,
          occurredAt: now,
          createdBy: "시스템 자동 연계",
        };
        setActivities((prev) => [onboardingActivity, ...prev]);
      }

      // 4. Set Undo Toast if not won
      if (!isWon) {
        setUndoState({
          dealId: deal.id,
          fromStageId,
          toStageId: targetStageId,
          dealName: deal.name,
          orgName: org?.name || "고객사",
          timestamp: Date.now(),
        });
      } else {
        setUndoState(null);
      }

      setPendingTransition(null);

      // Sync with Spring Boot Backend API
      apiCaller
        .post<Deal>(
          { url: `/api/deals/${dealId}/transition` },
          { data: { targetStageId, reason, extraData } }
        )
        .then(() => setIsBackendConnected?.(true))
        .catch((err) => {
          console.warn("Failed to sync transition with backend:", err);
        });
    },
    [deals, salesStages, getOrgById, setTransitions, setDeals, setPurchases, setOrganizations, setActivities, setIsBackendConnected]
  );

  // Request Deal Transition with rule validation
  const requestDealTransition = useCallback(
    (dealId: string, targetStageId: string) => {
      const deal = deals.find((d) => d.id === dealId);
      if (!deal || deal.stageId === targetStageId) return;

      const fromStage = salesStages.find((s) => s.id === deal.stageId);
      const targetStage = salesStages.find((s) => s.id === targetStageId);
      if (!fromStage || !targetStage) return;

      const fromIdx = fromStage.position;
      const targetIdx = targetStage.position;

      const isBackward = targetIdx < fromIdx;
      const isSkip = targetIdx - fromIdx > 1;

      const requiresModal =
        isBackward ||
        isSkip ||
        targetStageId === "proposal" ||
        targetStageId === "negotiation" ||
        targetStageId === "won";

      if (requiresModal) {
        setPendingTransition({
          deal,
          targetStage,
          isBackward,
          isSkip,
          fromStage,
        });
      } else {
        executeDealTransition(dealId, targetStageId);
      }
    },
    [deals, salesStages, executeDealTransition]
  );

  // Undo last transition
  const undoLastTransition = useCallback(() => {
    if (!undoState) return;
    const { dealId, fromStageId } = undoState;
    executeDealTransition(dealId, fromStageId, undefined, "실행 취소");
    setUndoState(null);
  }, [undoState, executeDealTransition]);

  const clearUndo = useCallback(() => setUndoState(null), []);

  return {
    pendingTransition,
    setPendingTransition,
    undoState,
    setUndoState,
    requestDealTransition,
    executeDealTransition,
    undoLastTransition,
    clearUndo,
  };
}
