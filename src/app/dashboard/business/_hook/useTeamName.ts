"use client";

import { useState } from "react";
import { useDashboard } from "../../_context/DashboardContext";

export function useTeamName() {
  const { team, updateTeamName } = useDashboard();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const saveTeamName = async (name: string) => {
    if (!team || isSaving) return false;

    const trimmedName = name.trim();
    if (!trimmedName) return false;

    setIsSaving(true);
    setError("");

    try {
      await updateTeamName(trimmedName);
      return true;
    } catch {
      setError("팀명을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    team,
    isSaving,
    error,
    clearError: () => setError(""),
    saveTeamName,
  };
}
