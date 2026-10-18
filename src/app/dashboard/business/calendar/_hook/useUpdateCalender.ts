"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CalenderResponse, CalenderUpdateRequest } from "@/types/calender";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useUpdateCalender(onSuccess?: () => void | Promise<void>) {
  const { team } = useDashboard();
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const updateCalender = async (
    calenderId: string,
    request: CalenderUpdateRequest
  ): Promise<boolean> => {
    if (!team) {
      setUpdateError("팀 정보가 없습니다.");
      return false;
    }

    setIsUpdating(true);
    setUpdateError("");

    try {
      await apiCaller.put<CalenderResponse, CalenderUpdateRequest>(
        `/api/calenders/${calenderId}?teamId=${team.id}`,
        request
      );
      if (onSuccess) await onSuccess();
      return true;
    } catch {
      setUpdateError("일정 수정에 실패했습니다.");
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  return { updateCalender, isUpdating, updateError };
}
