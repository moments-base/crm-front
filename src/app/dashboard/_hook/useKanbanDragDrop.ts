"use client";

import React, { useState, useCallback } from "react";

export interface UseKanbanDragDropOptions {
  onDropItem?: (itemId: string, stageId: string) => void;
}

export function useKanbanDragDrop({ onDropItem }: UseKanbanDragDropOptions = {}) {
  const [dragOverStageId, setDragOverStageId] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverStageId((prev) => (prev !== stageId ? stageId : prev));
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent, stageId: string) => {
    setDragOverStageId((prev) => (prev === stageId ? null : prev));
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, stageId: string) => {
      e.preventDefault();
      setDragOverStageId(null);
      const itemId = e.dataTransfer.getData("text/plain");
      if (itemId && onDropItem) {
        onDropItem(itemId, stageId);
      }
    },
    [onDropItem]
  );

  return {
    dragOverStageId,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
