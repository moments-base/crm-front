import type { ReactNode } from "react";

type DashboardHeaderProps = {
  title: ReactNode;
  description: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
};

export default function DashboardHeader({
  title,
  description,
  eyebrow,
  actions,
}: DashboardHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-brand-cyan">
            {eyebrow}
          </div>
        )}
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-deep sm:text-2xl">
          {title}
        </h1>
        <p className="mt-1.5 text-xs text-brand-teal/75">{description}</p>
      </div>
      {actions && <div className="self-start sm:self-auto">{actions}</div>}
    </header>
  );
}
