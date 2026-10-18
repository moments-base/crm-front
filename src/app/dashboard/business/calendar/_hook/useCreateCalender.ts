"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CalenderCreateRequest, CalenderResponse } from "@/types/calender";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useCreateCalender(onSuccess?: () => void | Promise<void>) {
  const { team } = useDashboard();
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const createCalender = async (request: CalenderCreateRequest): Promise<boolean> => {
    if (!team) {
      setCreateError("팀 정보가 없습니다.");
      return false;
    }

    setIsCreating(true);
    setCreateError("");

    try {
      await apiCaller.post<CalenderResponse, CalenderCreateRequest>(
        `/api/calenders?teamId=${team.id}`,
        request
      );
      if (onSuccess) await onSuccess();
      return true;
    } catch {
      setCreateError("일정 등록에 실패했습니다. 입력값을 확인해주세요.");
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  return { createCalender, isCreating, createError };
}
