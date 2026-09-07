"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { CustomerStage } from "@/types/crm";
import { UseCustomerKanbanReturn } from "../_lib/types";

export function useCustomerKanban(): UseCustomerKanbanReturn {
  const { customerStages, filteredCustomers, moveCustomerStage } = useCRM();
  const [dragOverStageId, setDragOverStageId] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverStageId !== stageId) {
      setDragOverStageId(stageId);
    }
  };

  const handleDragLeave = (e: React.DragEvent, stageId: string) => {
    if (dragOverStageId === stageId) {
      setDragOverStageId(null);
    }
  };

  const handleDrop = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    setDragOverStageId(null);
    const orgId = e.dataTransfer.getData("text/plain");
    if (orgId) {
      moveCustomerStage(orgId, stageId as CustomerStage);
    }
  };

  return {
    customerStages,
    filteredCustomers,
    dragOverStageId,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
