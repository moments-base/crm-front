"use client";

import type { ReactNode } from "react";
import { CircleAlert, LoaderCircle, Mail, RefreshCw } from "lucide-react";
import DashboardHeader from "@/app/dashboard/_components/DashboardHeader";
import GmailConnectionPrompt from "./GmailConnectionPrompt";

type MailConnectionStateProps = {
  children: ReactNode;
  connected: boolean;
  connectionCheckFailed: boolean;
  error: string;
  isConnecting: boolean;
  isLoading: boolean;
  onClearError: () => void;
  onConnect: () => void;
  onRetry: () => void;
};

export default function MailConnectionState({
  children,
  connected,
  connectionCheckFailed,
  error,
  isConnecting,
  isLoading,
  onClearError,
  onConnect,
  onRetry,
}: MailConnectionStateProps) {
  return (
    <main className="w-full">
      <DashboardHeader
        eyebrow={
          <>
            <Mail className="h-3.5 w-3.5" />
            메일 연동
          </>
        }
        title={connected ? "이메일" : "Gmail 계정 연결"}
        description={
          connected
            ? "연결된 Gmail 계정으로 고객에게 메일을 보낼 수 있습니다."
            : "이메일 기능을 사용하기 전에 Gmail 연결 상태를 확인합니다."
        }
      />

      {error && !connectionCheckFailed && (
        <div
          role="alert"
          className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          <span className="flex items-start gap-2">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </span>
          <button
            type="button"
            onClick={onClearError}
            className="shrink-0 font-semibold underline underline-offset-2"
          >
            닫기
          </button>
        </div>
      )}

      {isLoading ? (
        <section
          aria-busy="true"
          className="grid min-h-110 place-items-center rounded-2xl border border-brand-teal/15 bg-white px-6 py-12 shadow-[0_4px_20px_rgba(34,66,72,0.05)]"
        >
          <div className="text-center">
            <LoaderCircle className="mx-auto h-5 w-5 animate-spin text-brand-cyan" />
            <p className="mt-3 text-xs text-brand-teal/60">
              Gmail 연결 상태를 확인하고 있어요.
            </p>
          </div>
        </section>
      ) : connectionCheckFailed ? (
        <section className="grid min-h-110 place-items-center rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
          <div>
            <CircleAlert className="mx-auto h-6 w-6 text-red-600" />
            <p className="mt-3 text-sm font-bold text-brand-deep">
              연결 상태를 확인하지 못했어요.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              다시 확인하기
            </button>
          </div>
        </section>
      ) : !connected ? (
        <GmailConnectionPrompt
          isConnecting={isConnecting}
          onConnect={onConnect}
        />
      ) : (
        children
      )}
    </main>
  );
}
