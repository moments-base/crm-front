import { BarChart3, Clock3, Gauge, Layers3 } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const upcomingFeatures = [
  {
    icon: Gauge,
    title: "실시간 사용량",
    description: "문의 수집량과 API 사용 현황을 한눈에 확인할 수 있어요.",
  },
  {
    icon: BarChart3,
    title: "기간별 추이",
    description: "일별·월별 사용량 변화를 보기 쉽게 제공할 예정이에요.",
  },
  {
    icon: Layers3,
    title: "채널별 분석",
    description: "연동된 채널마다 유입된 문의 비중을 비교할 수 있어요.",
  },
];

export default function UsagePage() {
  return (
    <div className="w-full">
      <header className="mb-8">
        <Badge variant="secondary" className="mb-3 rounded-full px-2.5 py-1">
          Contact API
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">
          사용량
        </h2>
        <p className="mt-2 max-w-2xl text-xs leading-6 text-brand-teal/60 sm:text-sm">
          Contact API 사용 현황을 더 정확하고 편리하게 확인할 수 있도록 준비하고 있습니다.
        </p>
      </header>

      <Card className="overflow-hidden rounded-3xl border-brand-teal/12 shadow-[var(--shadow-card)]">
        <CardContent className="p-0">
          <section className="relative overflow-hidden border-b border-brand-teal/10 bg-brand-cyan/[0.055] px-6 py-14 text-center sm:px-10 sm:py-18">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-20 size-64 rounded-full bg-brand-cyan/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-xl">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-deep text-white shadow-lg shadow-brand-deep/15">
                <Clock3 className="size-6" aria-hidden="true" />
              </span>
              <Badge className="mt-5 rounded-full bg-brand-amber px-3 py-1 text-white hover:bg-brand-amber">
                서비스 준비 중
              </Badge>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-brand-deep sm:text-2xl">
                사용량 대시보드를 만들고 있어요
              </h3>
              <p className="mt-3 text-xs leading-6 text-brand-teal/60 sm:text-sm">
                신뢰할 수 있는 집계 기준과 보기 쉬운 분석 화면을 준비한 뒤 제공하겠습니다.
              </p>
            </div>
          </section>

          <section className="grid gap-px bg-brand-teal/10 sm:grid-cols-3">
            {upcomingFeatures.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white p-6 sm:p-7">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-teal">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <h4 className="mt-4 text-sm font-bold text-brand-deep">{title}</h4>
                <p className="mt-2 text-mini leading-5 text-brand-teal/55">
                  {description}
                </p>
              </div>
            ))}
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
