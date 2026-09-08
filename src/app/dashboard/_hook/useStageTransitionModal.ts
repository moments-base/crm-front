"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import { Contact, Deal, Organization, PipelineStage } from "@/types/crm";

export interface UseStageTransitionModalReturn {
  isOpen: boolean;
  deal?: Deal;
  targetStage?: PipelineStage;
  fromStage?: PipelineStage;
  isBackward?: boolean;
  isSkip?: boolean;
  org?: Organization;
  contacts: Contact[];
  proposalAmount: number;
  setProposalAmount: (val: number) => void;
  proposalContent: string;
  setProposalContent: (val: string) => void;
  nextAction: string;
  setNextAction: (val: string) => void;
  nextActionAt: string;
  setNextActionAt: (val: string) => void;
  expectedCloseDate: string;
  setExpectedCloseDate: (val: string) => void;
  decisionMaker: string;
  setDecisionMaker: (val: string) => void;
  probability: number;
  setProbability: (val: number) => void;
  actualAmount: number;
  setActualAmount: (val: number) => void;
  contractDate: string;
  setContractDate: (val: string) => void;
  serviceStartDate: string;
  setServiceStartDate: (val: string) => void;
  serviceEndDate: string;
  setServiceEndDate: (val: string) => void;
  productName: string;
  setProductName: (val: string) => void;
  backwardReason: string;
  setBackwardReason: (val: string) => void;
  customReason: string;
  setCustomReason: (val: string) => void;
  formError: string;
  setFormError: (val: string) => void;
  handleClose: () => void;
  handleSubmit: (e: React.FormEvent) => void;
}

export interface StageTransitionModalProps {
  pendingTransition?: any;
  onClose?: () => void;
  onConfirm?: (
    dealId: string,
    targetStageId: string,
    extraData?: any,
    reason?: string
  ) => void;
  getOrgById?: (id?: string) => any;
  contacts?: any[];
}

export function useStageTransitionModal(
  props: StageTransitionModalProps = {}
): UseStageTransitionModalReturn {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Rendered outside CRMProvider
  }

  const pendingTransition =
    props.pendingTransition !== undefined
      ? props.pendingTransition
      : crmContext?.pendingTransition;

  const closeHandler =
    props.onClose || (() => crmContext?.setPendingTransition?.(null));

  const executeTransition =
    props.onConfirm ||
    ((dealId: string, targetStageId: string, extraData?: any, reason?: string) =>
      crmContext?.executeDealTransition?.(dealId, targetStageId, extraData, reason));

  const getOrg = props.getOrgById || crmContext?.getOrgById || (() => undefined);
  const contactsList = props.contacts || crmContext?.contacts || [];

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
      queueMicrotask(() => {
        const { deal } = pendingTransition;
        const now = Date.now();
        const todayStr = new Date(now).toISOString().split("T")[0];
        const nextWeekStr = new Date(now + 7 * 86400000).toISOString().split("T")[0];
        const nextYearStr = new Date(now + 365 * 86400000).toISOString().split("T")[0];

        setProposalAmount(deal.expectedAmount || 20000000);
        setActualAmount(deal.expectedAmount || 20000000);
        setNextAction(deal.nextAction || "제안서 피드백 확인");
        setNextActionAt(nextWeekStr);
        setExpectedCloseDate(deal.expectedCloseDate || nextWeekStr);
        setContractDate(todayStr);
        setServiceStartDate(todayStr);
        setServiceEndDate(nextYearStr);
        setFormError("");
      });
    }
  }, [pendingTransition]);

  if (!pendingTransition) {
    return {
      isOpen: false,
      contacts: [],
      proposalAmount,
      setProposalAmount,
      proposalContent,
      setProposalContent,
      nextAction,
      setNextAction,
      nextActionAt,
      setNextActionAt,
      expectedCloseDate,
      setExpectedCloseDate,
      decisionMaker,
      setDecisionMaker,
      probability,
      setProbability,
      actualAmount,
      setActualAmount,
      contractDate,
      setContractDate,
      serviceStartDate,
      setServiceStartDate,
      serviceEndDate,
      setServiceEndDate,
      productName,
      setProductName,
      backwardReason,
      setBackwardReason,
      customReason,
      setCustomReason,
      formError,
      setFormError,
      handleClose: () => {},
      handleSubmit: () => {},
    };
  }

  const { deal, targetStage, fromStage, isBackward, isSkip } = pendingTransition;
  const org = getOrg(deal.organizationId);

  const handleClose = () => {
    closeHandler();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const extraData: Record<string, unknown> = {};
    let finalReason = undefined;

    if (isBackward) {
      finalReason =
        backwardReason === "기타" ? customReason || "기타 사유" : backwardReason;
      executeTransition(deal.id, targetStage.id, extraData, finalReason);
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
        setFormError("예상 마감일을 지정해 주세요.");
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

    executeTransition(deal.id, targetStage.id, extraData, finalReason);
  };

  return {
    isOpen: true,
    deal,
    targetStage,
    fromStage,
    isBackward,
    isSkip,
    org,
    contacts: contactsList,
    proposalAmount,
    setProposalAmount,
    proposalContent,
    setProposalContent,
    nextAction,
    setNextAction,
    nextActionAt,
    setNextActionAt,
    expectedCloseDate,
    setExpectedCloseDate,
    decisionMaker,
    setDecisionMaker,
    probability,
    setProbability,
    actualAmount,
    setActualAmount,
    contractDate,
    setContractDate,
    serviceStartDate,
    setServiceStartDate,
    serviceEndDate,
    setServiceEndDate,
    productName,
    setProductName,
    backwardReason,
    setBackwardReason,
    customReason,
    setCustomReason,
    formError,
    setFormError,
    handleClose,
    handleSubmit,
  };
}
