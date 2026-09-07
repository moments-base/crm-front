"use client";

import React, { useState, useMemo } from "react";
import { useCRM } from "@/context/CRMContext";
import { UseSalesKanbanReturn } from "../_lib/types";

export function useSalesKanban(): UseSalesKanbanReturn {
  const {
    salesStages,
    filteredDeals,
    requestDealTransition,
    setIsNewDealModalOpen,
  } = useCRM();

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
    const dealId = e.dataTransfer.getData("text/plain");
    if (dealId) {
      requestDealTransition(dealId, stageId);
    }
  };

  const totalPipelineAmount = useMemo(() => {
    return filteredDeals.reduce((sum, d) => sum + (d.expectedAmount || 0), 0);
  }, [filteredDeals]);

  const totalWeightedAmount = useMemo(() => {
    return filteredDeals.reduce((sum, d) => {
      const stage = salesStages.find((s) => s.id === d.stageId);
      const prob = stage?.defaultProbability || 0;
      return sum + (d.expectedAmount || 0) * prob;
    }, 0);
  }, [filteredDeals, salesStages]);

  return {
    salesStages,
    filteredDeals,
    dragOverStageId,
    totalPipelineAmount,
    totalWeightedAmount,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    setIsNewDealModalOpen,
  };
}
