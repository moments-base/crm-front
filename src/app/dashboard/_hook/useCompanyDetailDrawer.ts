"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { getDaysSince } from "@/lib/analytics";
import { ActivityType, Activity, Contact, Deal, Employment, Organization, PipelineStage, Purchase } from "@/types/crm";

export interface UseCompanyDetailDrawerProps {
  selectedOrgId?: string | null;
  selectedDealId?: string | null;
  onClose?: () => void;
  org?: Organization;
  activeDeal?: Deal;
  orgContacts?: Contact[];
  orgEmployments?: Employment[];
  orgActivities?: Activity[];
  orgPurchases?: Purchase[];
  salesStages?: PipelineStage[];
  onUpdateDeal?: (dealId: string, updates: Partial<Deal>) => void;
  onAddActivity?: (activity: Omit<Activity, "id" | "occurredAt" | "createdBy"> & { occurredAt?: string }) => void;
}

export interface UseCompanyDetailDrawerReturn {
  isOpen: boolean;
  org?: Organization;
  activeDeal?: Deal;
  orgContacts: Contact[];
  orgEmployments: Employment[];
  orgActivities: Activity[];
  orgPurchases: Purchase[];
  currentStage?: PipelineStage;
  dwellDays: number;
  lastResponseDays?: number;
  newActivityType: ActivityType;
  setNewActivityType: (type: ActivityType) => void;
  newActivitySubject: string;
  setNewActivitySubject: (val: string) => void;
  newActivityContent: string;
  setNewActivityContent: (val: string) => void;
  isEditingNextAction: boolean;
  setIsEditingNextAction: (val: boolean) => void;
  editNextActionText: string;
  setEditNextActionText: (val: string) => void;
  editNextActionDate: string;
  setEditNextActionDate: (val: string) => void;
  handleClose: () => void;
  handleSaveNextAction: () => void;
  handleAddActivity: (e: React.FormEvent) => void;
}

export function useCompanyDetailDrawer(
  props: UseCompanyDetailDrawerProps = {}
): UseCompanyDetailDrawerReturn {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Outside CRMProvider
  }

  const selectedOrgId =
    props.selectedOrgId !== undefined ? props.selectedOrgId : crmContext?.selectedOrgId;
  const selectedDealId =
    props.selectedDealId !== undefined ? props.selectedDealId : crmContext?.selectedDealId;

  const deals: Deal[] = crmContext?.deals || [];
  const contacts: Contact[] = props.orgContacts || crmContext?.contacts || [];
  const employments: Employment[] = props.orgEmployments || crmContext?.employments || [];
  const activities: Activity[] = props.orgActivities || crmContext?.activities || [];
  const purchases: Purchase[] = props.orgPurchases || crmContext?.purchases || [];
  const salesStages: PipelineStage[] = props.salesStages || crmContext?.salesStages || [];

  const updateDeal = props.onUpdateDeal || crmContext?.updateDeal || (() => {});
  const addActivity = props.onAddActivity || crmContext?.addActivity || (() => {});

  const [newActivityType, setNewActivityType] = useState<ActivityType>("note");
  const [newActivitySubject, setNewActivitySubject] = useState("");
  const [newActivityContent, setNewActivityContent] = useState("");

  const [isEditingNextAction, setIsEditingNextAction] = useState(false);
  const [editNextActionText, setEditNextActionText] = useState("");
  const [editNextActionDate, setEditNextActionDate] = useState("");

  if (!selectedOrgId && !selectedDealId) {
    return {
      isOpen: false,
      orgContacts: [],
      orgEmployments: [],
      orgActivities: [],
      orgPurchases: [],
      dwellDays: 0,
      newActivityType,
      setNewActivityType,
      newActivitySubject,
      setNewActivitySubject,
      newActivityContent,
      setNewActivityContent,
      isEditingNextAction,
      setIsEditingNextAction,
      editNextActionText,
      setEditNextActionText,
      editNextActionDate,
      setEditNextActionDate,
      handleClose: () => {},
      handleSaveNextAction: () => {},
      handleAddActivity: () => {},
    };
  }

  let org = props.org || (selectedOrgId ? crmContext?.getOrgById?.(selectedOrgId) : undefined);
  const activeDeal =
    props.activeDeal ||
    (selectedDealId
      ? deals.find((d) => d.id === selectedDealId)
      : deals.find((d) => d.organizationId === org?.id && d.status === "open"));

  if (!org && activeDeal) {
    org = crmContext?.getOrgById?.(activeDeal.organizationId);
  }

  if (!org) {
    return {
      isOpen: false,
      orgContacts: [],
      orgEmployments: [],
      orgActivities: [],
      orgPurchases: [],
      dwellDays: 0,
      newActivityType,
      setNewActivityType,
      newActivitySubject,
      setNewActivitySubject,
      newActivityContent,
      setNewActivityContent,
      isEditingNextAction,
      setIsEditingNextAction,
      editNextActionText,
      setEditNextActionText,
      editNextActionDate,
      setEditNextActionDate,
      handleClose: () => {},
      handleSaveNextAction: () => {},
      handleAddActivity: () => {},
    };
  }

  const orgContacts = props.orgContacts || contacts.filter(
    (c) => c.currentOrganizationId === org?.id
  );
  const orgEmployments = props.orgEmployments || employments.filter(
    (e) => e.organizationId === org?.id
  );
  const orgActivities = props.orgActivities || activities
    .filter((a) => a.organizationId === org?.id)
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );
  const orgPurchases = props.orgPurchases || purchases.filter((p) => p.organizationId === org?.id);

  const currentStage = activeDeal
    ? salesStages.find((s) => s.id === activeDeal.stageId)
    : undefined;

  const dwellDays = activeDeal
    ? getDaysSince(activeDeal.enteredCurrentStageAt)
    : 0;

  const lastResponseDays = org.lastInboundAt
    ? getDaysSince(org.lastInboundAt)
    : undefined;

  const handleClose = () => {
    if (props.onClose) {
      props.onClose();
    } else {
      crmContext?.setSelectedOrgId?.(null);
      crmContext?.setSelectedDealId?.(null);
    }
    setIsEditingNextAction(false);
  };

  const handleSaveNextAction = () => {
    if (activeDeal) {
      updateDeal(activeDeal.id, {
        nextAction: editNextActionText,
        nextActionAt: editNextActionDate || undefined,
      });
      setIsEditingNextAction(false);
    }
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivitySubject.trim()) return;

    addActivity({
      organizationId: org!.id,
      dealId: activeDeal?.id,
      type: newActivityType,
      subject: newActivitySubject,
      content: newActivityContent,
      direction: "outbound",
    });

    setNewActivitySubject("");
    setNewActivityContent("");
  };

  return {
    isOpen: true,
    org,
    activeDeal,
    orgContacts,
    orgEmployments,
    orgActivities,
    orgPurchases,
    currentStage,
    dwellDays,
    lastResponseDays,
    newActivityType,
    setNewActivityType,
    newActivitySubject,
    setNewActivitySubject,
    newActivityContent,
    setNewActivityContent,
    isEditingNextAction,
    setIsEditingNextAction,
    editNextActionText,
    setEditNextActionText,
    editNextActionDate,
    setEditNextActionDate,
    handleClose,
    handleSaveNextAction,
    handleAddActivity,
  };
}
