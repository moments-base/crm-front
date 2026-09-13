"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface DashboardContextValue {
  teamId: string | null;
  setTeamId: (teamId: string | null) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

interface DashboardProviderProps {
  children: ReactNode;
}

export function DashboardProvider({ children }: DashboardProviderProps) {
  const [teamId, setTeamId] = useState<string | null>(null);

  const value = useMemo(
    () => ({ teamId, setTeamId }),
    [teamId],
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
