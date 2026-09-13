"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import apiCaller from "@/lib/apiCaller";
import type { TeamType } from "@/types/team";

interface DashboardContextValue {
  team: TeamType | null;
  setTeam: (team: TeamType | null) => void;
  teams: TeamType[];
  isTeamsLoading: boolean;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

interface DashboardProviderProps {
  children: ReactNode;
}

export function DashboardProvider({ children }: DashboardProviderProps) {
  const [team, setTeam] = useState<TeamType | null>(null);
  const [teams, setTeams] = useState<TeamType[]>([]);
  const [isTeamsLoading, setIsTeamsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadTeams() {
      try {
        const response = await apiCaller.get<TeamType[]>("/api/teams");
        if (!active) return;

        setTeams(response);
        setTeam((currentTeam) => currentTeam ?? response[0] ?? null);
      } catch {
        // 팀 조회 오류 처리는 추후 공통 처리에서 연결합니다.
      } finally {
        if (active) setIsTeamsLoading(false);
      }
    }

    void loadTeams();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({ team, setTeam, teams, isTeamsLoading }),
    [team, teams, isTeamsLoading],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboard는 DashboardProvider 내부에서 사용해야 합니다.");
  }

  return context;
}
