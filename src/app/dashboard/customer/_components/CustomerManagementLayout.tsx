"use client";

import type { ReactNode } from "react";
import { CircleAlert, RefreshCw } from "lucide-react";
import CustomerManagementHeader, {
  type CustomerManagementHeaderProps,
} from "./CustomerManagementHeader";

type CustomerManagementLayoutProps = CustomerManagementHeaderProps & {
  children: ReactNode;
  error?: string;
  onRetry: () => void;
};

export default function CustomerManagementLayout({
  children,
  error,
  onRetry,
  ...headerProps
}: CustomerManagementLayoutProps) {
  return (
    <div className="min-h-screen">
      <main className="w-full">
        <CustomerManagementHeader {...headerProps} />

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
          >
            <span className="flex items-center gap-2">
              <CircleAlert className="h-4 w-4 shrink-0" />
              {error}
            </span>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex shrink-0 items-center gap-1.5 font-bold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              다시 시도
            </button>
          </div>
        )}

        {children}
      </main>
    </div>
  );
}
