"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import apiCaller from "@/lib/apiCaller";
import type { TeamType, UpdateTeamNameRequest } from "@/types/team";

interface DashboardContextValue {
  team: TeamType | null;
  setTeam: (team: TeamType | null) => void;
  teams: TeamType[];
  isTeamsLoading: boolean;
  updateTeamName: (name: string) => Promise<TeamType>;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

interface DashboardProviderProps {
  children: ReactNode;
}

export function DashboardProvider({ children }: DashboardProviderProps) {
  const [team, setTeam] = useState<TeamType | null>(null);
  const [teams, setTeams] = useState<TeamType[]>([]);
  const [isTeamsLoading, setIsTeamsLoading] = useState(true);

  const updateTeamName = useCallback(
    async (name: string) => {
      if (!team) {
        throw new Error("수정할 팀이 없습니다.");
      }

      const updatedTeam = await apiCaller.put<TeamType, UpdateTeamNameRequest>(
        `/api/teams/${encodeURIComponent(team.id)}`,
        { name },
      );
      const nextTeam = { ...team, ...updatedTeam, name };

      setTeam(nextTeam);
      setTeams((currentTeams) =>
        currentTeams.map((currentTeam) =>
          currentTeam.id === nextTeam.id ? nextTeam : currentTeam,
        ),
      );

      return nextTeam;
    },
    [team],
  );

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
    () => ({ team, setTeam, teams, isTeamsLoading, updateTeamName }),
    [team, teams, isTeamsLoading, updateTeamName],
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
    throw new Error(
      "useDashboard는 DashboardProvider 내부에서 사용해야 합니다.",
    );
  }

  return context;
}
