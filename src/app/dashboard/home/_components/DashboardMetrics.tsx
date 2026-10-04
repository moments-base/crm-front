import { CalendarDays, TrendingUp, UserRoundCheck, Users } from "lucide-react";

type DashboardMetricsProps = {
  customerCount: number;
  activeFunnels: number;
  conversionRate: number;
  scheduleCount: number;
  isLoading: boolean;
};

export default function DashboardMetrics({ customerCount, activeFunnels, conversionRate, scheduleCount, isLoading }: DashboardMetricsProps) {
  const metrics = [
    { label: "전체 고객", value: customerCount, suffix: "명", icon: Users, tone: "bg-brand-deep/8 text-brand-deep" },
    { label: "진행 중인 퍼널", value: activeFunnels, suffix: "건", icon: TrendingUp, tone: "bg-brand-teal/10 text-brand-teal" },
    { label: "충성 고객 전환", value: conversionRate, suffix: "%", icon: UserRoundCheck, tone: "bg-brand-cyan/12 text-brand-cyan" },
    { label: "오늘 일정", value: scheduleCount, suffix: "건", icon: CalendarDays, tone: "bg-brand-amber/12 text-brand-amber" },
  ];

  return (
    <section className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {metrics.map(({ label, value, suffix, icon: Icon, tone }) => (
        <div key={label} className="rounded-2xl border border-brand-teal/15 bg-white p-4 shadow-[0_4px_18px_rgba(34,66,72,0.045)] sm:p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold text-brand-teal/75">{label}</p><span className={`grid h-8 w-8 place-items-center rounded-xl ${tone}`}><Icon className="h-4 w-4" /></span></div>
          <p className="mt-4 text-2xl font-extrabold tracking-tight text-brand-deep">{isLoading ? <span className="inline-block h-7 w-14 animate-pulse rounded bg-brand-teal/10" /> : value}{!isLoading && <span className="ml-1 text-xs font-semibold text-brand-teal/55">{suffix}</span>}</p>
        </div>
      ))}
    </section>
  );
}
