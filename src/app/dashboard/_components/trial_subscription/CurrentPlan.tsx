import type { TeamUsagePassResponse } from "@/types/team";

interface CurrentPlanProps {
  plan: TeamUsagePassResponse["plan"];
}

export default function CurrentPlan({ plan }: CurrentPlanProps) {
  return (
    <div className="mx-3 mb-3 rounded-xl border border-brand-teal/15 bg-brand-cyan/5 p-3">
      <p className="text-mini font-semibold tracking-wide text-brand-teal/70">
        현재 플랜
      </p>
      <p className="mt-1 text-sm font-bold text-brand-deep">
        {plan === "BASIC" ? "베이직" : plan}
      </p>
    </div>
  );
}
