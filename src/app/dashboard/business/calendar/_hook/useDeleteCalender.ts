"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useDeleteCalender(onSuccess?: () => void | Promise<void>) {
  const { team } = useDashboard();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const deleteCalender = async (calenderId: string): Promise<boolean> => {
    if (!team) {
      setDeleteError("팀 정보가 없습니다.");
      return false;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      await apiCaller.delete(`/api/calenders/${calenderId}?teamId=${team.id}`);
      if (onSuccess) await onSuccess();
      return true;
    } catch {
      setDeleteError("일정 삭제에 실패했습니다.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return { deleteCalender, isDeleting, deleteError };
}
