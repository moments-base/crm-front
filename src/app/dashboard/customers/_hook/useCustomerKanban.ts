"use client";

import { useState } from "react";
import { useKanbanDragDrop } from "@/app/dashboard/_hook/useKanbanDragDrop";
import { CustomerStage } from "@/types/crm";
import { useCustomerData } from "./useCustomerData";
import { useCustomerFilters } from "./useCustomerFilters";

export function useCustomerKanban() {
  // 1. Core Data & Mutations
  const customerData = useCustomerData();

  // 2. Search & Filtering
  const filters = useCustomerFilters({
    organizations: customerData.organizations,
  });

  // 3. Drag & Drop Event Handling
  const dragDrop = useKanbanDragDrop({
    onDropItem: (orgId, stageId) => {
      customerData.moveCustomerStage(orgId, stageId as CustomerStage);
    },
  });

  // 4. Drawer Selection UI States
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  return {
    // Entities & lookups
    customerStages: customerData.customerStages,
    organizations: customerData.organizations,
    deals: customerData.deals,
    contacts: customerData.contacts,
    activities: customerData.activities,
    purchases: customerData.purchases,
    isLoading: customerData.isLoading,
    isBackendConnected: customerData.isBackendConnected,
    refreshFromBackend: customerData.refreshFromBackend,

    // Filtering
    filteredCustomers: filters.filteredCustomers,
    searchQuery: filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,
    activeFilter: filters.activeFilter,
    setActiveFilter: filters.setActiveFilter,

    // Mutations & Promotions
    moveCustomerStage: customerData.moveCustomerStage,
    promoteToLoyal: customerData.promoteToLoyal,
    updateOrganization: customerData.updateOrganization,
    loyalRecommendationOrg: customerData.loyalRecommendationOrg,
    setLoyalRecommendationOrg: customerData.setLoyalRecommendationOrg,

    // Drag & Drop
    dragOverStageId: dragDrop.dragOverStageId,
    handleDragOver: dragDrop.handleDragOver,
    handleDragLeave: dragDrop.handleDragLeave,
    handleDrop: dragDrop.handleDrop,

    // Drawer Selection
    selectedOrgId,
    setSelectedOrgId,
    selectedDealId,
    setSelectedDealId,
  };
}
