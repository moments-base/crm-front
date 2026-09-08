"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { RotateCcw, X, CheckCircle2 } from "lucide-react";
import { UndoState } from "@/app/dashboard/sales/_hook/useSalesKanban";
import { PipelineStage } from "@/types/crm";

export interface UndoToastProps {
  undoState?: UndoState | null;
  onUndo?: () => void;
  onDismiss?: () => void;
  salesStages?: PipelineStage[];
}

export function UndoToast(props: UndoToastProps = {}) {
  let crmContext: any = null;
  try {
    crmContext = useCRM();
  } catch (e) {
    // Outside CRMProvider
  }

  const undoState = props.undoState !== undefined ? props.undoState : crmContext?.undoState;
  const undoLastTransition = props.onUndo || crmContext?.undoLastTransition || (() => {});
  const clearUndo = props.onDismiss || crmContext?.clearUndo || (() => {});
  const salesStages: PipelineStage[] = props.salesStages || crmContext?.salesStages || [];

  if (!undoState) return null;

  const targetStage = salesStages.find((s) => s.id === undoState.toStageId);

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
      <div className="flex items-center gap-3 px-4 py-3 bg-neutral-900 text-white rounded-xl shadow-xl border border-neutral-800 text-xs">
        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-white">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
        <div className="text-xs font-normal">
          <span className="font-medium text-white">
            {undoState.orgName}
          </span>
          을(를){" "}
          <span className="font-medium text-neutral-300">
            {targetStage?.name || undoState.toStageId}
          </span>{" "}
          단계로 이동했습니다.
        </div>
        <div className="flex items-center gap-2 ml-2">
          <button
            onClick={undoLastTransition}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-normal bg-white text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>실행 취소</span>
          </button>
          <button
            onClick={clearUndo}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
