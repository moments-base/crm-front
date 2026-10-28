"use client";

import { useEffect, useState } from "react";
import { useDashboard } from "../../_context/DashboardContext";
import apiCaller from "@/lib/apiCaller";
import type { TeamUsagePassResponse } from "@/types/team";
import CurrentPlan from "./CurrentPlan";
import TrialSubscriptionCta from "./TrialSubscriptionCta";

interface TrialSubscriptionProps {
  onNavigate: () => void;
}

interface UsagePassState {
  pass: TeamUsagePassResponse;
  observedAt: number;
}

export default function TrialSubscription({
  onNavigate,
}: TrialSubscriptionProps) {
  const { team } = useDashboard();
  const [usagePass, setUsagePass] = useState<UsagePassState | null>(null);

  useEffect(() => {
    let active = true;
    const teamId = team?.id;

    async function loadUsagePass() {
      setUsagePass(null);
      if (!teamId) return;

      try {
        const plan = await apiCaller.get<TeamUsagePassResponse>(
          `/api/teams/${encodeURIComponent(teamId)}/plan`,
        );

        if (active) setUsagePass({ pass: plan, observedAt: Date.now() });
      } catch {
        if (active) setUsagePass(null);
      }
    }

    void loadUsagePass();

    return () => {
      active = false;
    };
  }, [team?.id]);

  if (!usagePass) return null;

  if (!usagePass.pass.trial) {
    return <CurrentPlan plan={usagePass.pass.plan} />;
  }

  return (
    <TrialSubscriptionCta
      usableFrom={usagePass.pass.usableFrom}
      usableUntil={usagePass.pass.usableUntil}
      observedAt={usagePass.observedAt}
      onNavigate={onNavigate}
    />
  );
}
