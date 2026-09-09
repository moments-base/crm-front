"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import { getDaysSince } from "@/lib/analytics";
import {
  ActivityType,
  Activity,
  Contact,
  Deal,
  Employment,
  Organization,
  PipelineStage,
  Purchase,
  CustomerResponse,
  CustomerUpdateRequest,
} from "@/types/crm";

export interface UseCompanyDetailDrawerProps {
  selectedOrgId?: string | null;
  selectedDealId?: string | null;
  onClose?: () => void;
  customer?: CustomerResponse;
  org?: Organization;
  activeDeal?: Deal;
  orgContacts?: Contact[];
  orgEmployments?: Employment[];
  orgActivities?: Activity[];
  orgPurchases?: Purchase[];
  salesStages?: PipelineStage[];
  onUpdateDeal?: (dealId: string, updates: Partial<Deal>) => void;
  onUpdateCustomer?: (id: string, payload: CustomerUpdateRequest) => Promise<void>;
  onAddActivity?: (activity: Omit<Activity, "id" | "occurredAt" | "createdBy"> & { occurredAt?: string }) => void;
}

export interface UseCompanyDetailDrawerReturn {
  isOpen: boolean;
  customer?: CustomerResponse;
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

  // Next action editing
  isEditingNextAction: boolean;
  setIsEditingNextAction: (val: boolean) => void;
  editNextActionText: string;
  setEditNextActionText: (val: string) => void;
  editNextActionDate: string;
  setEditNextActionDate: (val: string) => void;

  // Customer editing (CustomerUpdateRequest)
  isEditingCustomer: boolean;
  setIsEditingCustomer: (val: boolean) => void;
  editCustomerName: string;
  setEditCustomerName: (val: string) => void;
  editCustomerCompany: string;
  setEditCustomerCompany: (val: string) => void;
  editCustomerEmail: string;
  setEditCustomerEmail: (val: string) => void;
  editCustomerPhone: string;
  setEditCustomerPhone: (val: string) => void;
  editCustomerMemo: string;
  setEditCustomerMemo: (val: string) => void;

  handleClose: () => void;
  handleSaveNextAction: () => void;
  handleSaveCustomer: () => Promise<void>;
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

  // Customer Editing State
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editCustomerCompany, setEditCustomerCompany] = useState("");
  const [editCustomerEmail, setEditCustomerEmail] = useState("");
  const [editCustomerPhone, setEditCustomerPhone] = useState("");
  const [editCustomerMemo, setEditCustomerMemo] = useState("");

  const activeDeal =
    props.activeDeal ||
    (selectedDealId
      ? deals.find((d) => d.id === selectedDealId)
      : deals.find((d) => (d.customerId === selectedOrgId || d.organizationId === selectedOrgId) && d.status === "open"));

  let customer =
    props.customer ||
    activeDeal?.customer;

  let org = props.org || (selectedOrgId ? crmContext?.getOrgById?.(selectedOrgId) : undefined);
  if (!org && activeDeal) {
    org = crmContext?.getOrgById?.(activeDeal.organizationId);
  }

  // Sync edit states when customer changes
  useEffect(() => {
    if (customer) {
      setEditCustomerName(customer.name || "");
      setEditCustomerCompany(customer.companyName || "");
      setEditCustomerEmail(customer.email || "");
      setEditCustomerPhone(customer.phone || "");
      setEditCustomerMemo(customer.memo || "");
    }
  }, [customer]);

  if (!selectedOrgId && !selectedDealId && !props.customer && !props.org) {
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
      isEditingCustomer,
      setIsEditingCustomer,
      editCustomerName,
      setEditCustomerName,
      editCustomerCompany,
      setEditCustomerCompany,
      editCustomerEmail,
      setEditCustomerEmail,
      editCustomerPhone,
      setEditCustomerPhone,
      editCustomerMemo,
      setEditCustomerMemo,
      handleClose: () => {},
      handleSaveNextAction: () => {},
      handleSaveCustomer: async () => {},
      handleAddActivity: () => {},
    };
  }

  const orgContacts = props.orgContacts || contacts.filter(
    (c) => c.currentOrganizationId === org?.id || c.currentOrganizationId === customer?.id
  );
  const orgEmployments = props.orgEmployments || employments.filter(
    (e) => e.organizationId === org?.id || e.organizationId === customer?.id
  );
  const orgActivities = props.orgActivities || activities
    .filter((a) => a.organizationId === org?.id || a.organizationId === customer?.id)
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );
  const orgPurchases = props.orgPurchases || purchases.filter(
    (p) => p.organizationId === org?.id || p.organizationId === customer?.id
  );

  const currentStage = activeDeal
    ? salesStages.find((s) => s.id === activeDeal.stageId)
    : undefined;

  const dwellDays = activeDeal
    ? getDaysSince(activeDeal.enteredCurrentStageAt)
    : 0;

  const lastResponseDays = org?.lastInboundAt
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
    setIsEditingCustomer(false);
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

  const handleSaveCustomer = async () => {
    const targetId = customer?.id || org?.id || activeDeal?.customerId || activeDeal?.organizationId;
    if (!targetId || !editCustomerName.trim()) return;

    const payload: CustomerUpdateRequest = {
      name: editCustomerName.trim(),
      companyName: editCustomerCompany.trim() || undefined,
      email: editCustomerEmail.trim() || undefined,
      phone: editCustomerPhone.trim() || undefined,
      memo: editCustomerMemo.trim() || undefined,
    };

    if (props.onUpdateCustomer) {
      await props.onUpdateCustomer(targetId, payload);
    }
    setIsEditingCustomer(false);
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivitySubject.trim()) return;

    addActivity({
      organizationId: (customer?.id || org?.id) || "unknown",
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
    customer,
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
    isEditingCustomer,
    setIsEditingCustomer,
    editCustomerName,
    setEditCustomerName,
    editCustomerCompany,
    setEditCustomerCompany,
    editCustomerEmail,
    setEditCustomerEmail,
    editCustomerPhone,
    setEditCustomerPhone,
    editCustomerMemo,
    setEditCustomerMemo,
    handleClose,
    handleSaveNextAction,
    handleSaveCustomer,
    handleAddActivity,
  };
}
