"use client";

import { useState } from "react";
import { useKanbanDragDrop } from "@/app/dashboard/_hook/useKanbanDragDrop";
import { useSalesData, CreateDealInput } from "./useSalesData";
import { useDealTransitions, UndoState, PendingTransition } from "./useDealTransitions";
import { useDealFilters } from "./useDealFilters";

export type { CreateDealInput, UndoState, PendingTransition };

export function useSalesKanban() {
  // 1. Core Data & Mutations
  const salesData = useSalesData();

  // 2. Stage Transitions & Undo
  const transitions = useDealTransitions({
    deals: salesData.deals,
    salesStages: salesData.salesStages,
    getOrgById: salesData.getOrgById,
    getCustomerById: salesData.getCustomerById,
    setDeals: salesData.setDeals,
    setTransitions: salesData.setTransitions,
    setPurchases: salesData.setPurchases,
    setOrganizations: salesData.setOrganizations,
    setActivities: salesData.setActivities,
    setIsBackendConnected: salesData.setIsBackendConnected,
  });

  // 3. Search, Filter & Pipeline Aggregations
  const filters = useDealFilters({
    deals: salesData.deals,
    salesStages: salesData.salesStages,
    getOrgById: salesData.getOrgById,
    getCustomerById: salesData.getCustomerById,
  });

  // 4. Drag & Drop Event Handling
  const dragDrop = useKanbanDragDrop({
    onDropItem: transitions.requestDealTransition,
  });

  // 5. Modal & Selection UI States
  const [isNewDealModalOpen, setIsNewDealModalOpen] = useState<boolean>(false);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);

  return {
    // Customer Data & lookups
    customers: salesData.customers,
    getCustomerById: salesData.getCustomerById,
    updateCustomer: salesData.updateCustomer,
    deleteCustomer: salesData.deleteCustomer,

    // Data & lookups
    salesStages: salesData.salesStages,
    deals: salesData.deals,
    organizations: salesData.organizations,
    contacts: salesData.contacts,
    purchases: salesData.purchases,
    activities: salesData.activities,
    transitions: salesData.transitions,
    isLoading: salesData.isLoading,
    isBackendConnected: salesData.isBackendConnected,
    getOrgById: salesData.getOrgById,
    getContactById: salesData.getContactById,
    createDeal: salesData.createDeal,
    updateDeal: salesData.updateDeal,
    addActivity: salesData.addActivity,
    refreshFromBackend: salesData.refreshFromBackend,

    // Filter & aggregations
    filteredDeals: filters.filteredDeals,
    searchQuery: filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,
    activeFilter: filters.activeFilter,
    setActiveFilter: filters.setActiveFilter,
    totalPipelineAmount: filters.totalPipelineAmount,
    totalWeightedAmount: filters.totalWeightedAmount,

    // Transitions & Undo
    pendingTransition: transitions.pendingTransition,
    setPendingTransition: transitions.setPendingTransition,
    undoState: transitions.undoState,
    undoLastTransition: transitions.undoLastTransition,
    clearUndo: transitions.clearUndo,
    requestDealTransition: transitions.requestDealTransition,
    executeDealTransition: transitions.executeDealTransition,

    // Drag & Drop
    dragOverStageId: dragDrop.dragOverStageId,
    handleDragOver: dragDrop.handleDragOver,
    handleDragLeave: dragDrop.handleDragLeave,
    handleDrop: dragDrop.handleDrop,

    // Modals & Drawer Selection
    isNewDealModalOpen,
    setIsNewDealModalOpen,
    selectedDealId,
    setSelectedDealId,
    selectedOrgId,
    setSelectedOrgId,
  };
}
