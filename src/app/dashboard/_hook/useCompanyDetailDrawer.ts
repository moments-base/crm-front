"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { getDaysSince } from "@/lib/analytics";
import { ActivityType, Activity, Contact, Deal, Employment, Organization, PipelineStage, Purchase } from "@/types/crm";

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

export function useCompanyDetailDrawer(): UseCompanyDetailDrawerReturn {
  const {
    selectedOrgId,
    setSelectedOrgId,
    selectedDealId,
    setSelectedDealId,
    getOrgById,
    deals,
    contacts,
    employments,
    activities,
    purchases,
    salesStages,
    updateDeal,
    addActivity,
  } = useCRM();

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

  let org = selectedOrgId ? getOrgById(selectedOrgId) : undefined;
  const activeDeal = selectedDealId
    ? deals.find((d) => d.id === selectedDealId)
    : deals.find((d) => d.organizationId === org?.id && d.status === "open");

  if (!org && activeDeal) {
    org = getOrgById(activeDeal.organizationId);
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

  const orgContacts = contacts.filter(
    (c) => c.currentOrganizationId === org?.id
  );
  const orgEmployments = employments.filter(
    (e) => e.organizationId === org?.id
  );
  const orgActivities = activities
    .filter((a) => a.organizationId === org?.id)
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );
  const orgPurchases = purchases.filter((p) => p.organizationId === org?.id);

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
    setSelectedOrgId(null);
    setSelectedDealId(null);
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
