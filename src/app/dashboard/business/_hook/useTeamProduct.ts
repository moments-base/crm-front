"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type {
  TeamProductRequest,
  TeamProductResponse,
} from "@/types/business";
import { useDashboard } from "../../_context/DashboardContext";

export function useTeamProduct() {
  const { team, isTeamsLoading } = useDashboard();
  const teamId = team?.id;
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const requestIdRef = useRef(0);

  const loadProduct = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    if (!teamId) {
      setContent("");
      setError("");
      setIsLoading(isTeamsLoading);
      return;
    }

    setContent("");
    setIsLoading(true);
    setError("");

    try {
      const response = await apiCaller.get<TeamProductResponse[]>(
        `/api/team-products?teamId=${encodeURIComponent(teamId)}`,
      );

      if (requestId === requestIdRef.current) {
        setContent(response?.[0]?.summary ?? "");
      }
    } catch {
      if (requestId === requestIdRef.current) {
        setError("사업 정보를 불러오지 못했습니다.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, [isTeamsLoading, teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadProduct());
  }, [loadProduct]);

  const saveSummary = async (content: string) => {
    if (!team || isSaving) return false;

    const summary = content.trim();
    if (!summary) return false;

    setIsSaving(true);
    setError("");

    try {
      const request: TeamProductRequest = { summary };
      await apiCaller.post<
        TeamProductResponse,
        TeamProductRequest
      >(
        `/api/team-products?teamId=${encodeURIComponent(team.id)}`,
        request,
      );

      setContent(summary);
      return true;
    } catch {
      setError("사업 정보를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    team,
    content,
    setContent,
    isLoading,
    isSaving,
    error,
    loadProduct,
    saveSummary,
  };
}
