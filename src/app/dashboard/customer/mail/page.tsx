"use client";

import { Suspense, useCallback, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CircleAlert,
  Clock3,
  LoaderCircle,
  LockKeyhole,
  Mail,
  RefreshCw,
  ShieldCheck,
  Unplug,
} from "lucide-react";
import DashboardHeader from "@/app/dashboard/_components/DashboardHeader";
import GmailComposer from "./_components/GmailComposer";
import GmailConnectionPrompt from "./_components/GmailConnectionPrompt";
import GoogleLogo from "./_components/GoogleLogo";
import SentGmailMessageList, {
  type MessageHistoryView,
} from "./_components/SentGmailMessageList";
import { useGmailConnection } from "./_hook/useGmailConnection";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatConnectedAt(value: string | null) {
  if (!value) return "연결 시각 정보 없음";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : `${dateFormatter.format(date)} 연결`;
}

export default function GmailConnectionPage() {
  return (
    <Suspense fallback={<MailPageFallback />}>
      <GmailConnectionPageContent />
    </Suspense>
  );
}

function GmailConnectionPageContent() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    connection,
    isLoading,
    pendingAction,
    error,
    clearError,
    loadConnection,
    startConnection,
    removeConnection,
  } = useGmailConnection();
  const [isConfirmingDisconnect, setIsConfirmingDisconnect] = useState(false);
  const [messageListVersion, setMessageListVersion] = useState(0);
  const requestedView = searchParams.get("view");
  const messageHistoryView: MessageHistoryView =
    requestedView === "bulk" || requestedView === "pending"
      ? requestedView
      : "individual";
  const expandedIndividualMessageId = searchParams.get("messageId");
  const expandedBulkMessageId = searchParams.get("bulkMessageId");
  const expandedBulkRecipientMessageId = searchParams.get("recipientMessageId");

  const updateMailUrl = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const changeMessageHistoryView = (view: MessageHistoryView) => {
    updateMailUrl({
      view,
      messageId: null,
      bulkMessageId: null,
      recipientMessageId: null,
    });
  };

  const connected = Boolean(connection?.connected);
  const connectionCheckFailed = !isLoading && connection === null;
  const isConnecting = pendingAction === "connect";
  const isDisconnecting = pendingAction === "disconnect";

  const handleDisconnect = async () => {
    const disconnected = await removeConnection();
    if (disconnected) setIsConfirmingDisconnect(false);
  };

  return (
    <div className="min-h-screen">
      <main className="w-full">
        <DashboardHeader
          eyebrow={<><Mail className="h-3.5 w-3.5" />메일 연동</>}
          title={connected ? "이메일" : "Gmail 계정 연결"}
          description={connected
            ? "연결된 Gmail 계정으로 고객에게 메일을 보낼 수 있습니다."
            : "이메일 기능을 사용하기 전에 Gmail 연결 상태를 확인합니다."}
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
              onClick={clearError}
              className="shrink-0 font-semibold underline underline-offset-2"
            >
              닫기
            </button>
          </div>
        )}

        {isLoading ? (
          <section
            aria-busy="true"
            aria-live="polite"
            className="grid min-h-[440px] place-items-center rounded-2xl border border-brand-teal/15 bg-white px-6 py-12 shadow-[0_4px_20px_rgba(34,66,72,0.05)]"
          >
            <div className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-cyan/10 text-brand-cyan">
                <Mail className="h-6 w-6" />
              </span>
              <LoaderCircle className="mx-auto mt-5 h-5 w-5 animate-spin text-brand-cyan" />
              <h2 className="mt-3 text-sm font-bold text-brand-deep">Gmail 연결 상태를 확인하고 있어요</h2>
              <p className="mt-1.5 text-xs text-brand-teal/60">잠시만 기다려 주세요.</p>
            </div>
          </section>
        ) : connectionCheckFailed ? (
          <section className="grid min-h-[440px] place-items-center rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
            <div className="max-w-md">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-600">
                <CircleAlert className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-lg font-bold text-brand-deep">연결 상태를 확인하지 못했어요</h2>
              <p role="alert" className="mt-2 text-xs leading-5 text-brand-teal/65">
                {error || "일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요."}
              </p>
              <button
                type="button"
                onClick={() => void loadConnection()}
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-teal"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                다시 확인하기
              </button>
            </div>
          </section>
        ) : !connected ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <GmailConnectionPrompt
              isConnecting={isConnecting}
              onConnect={() => void startConnection()}
            />

            <aside className="space-y-4">
              <section className="rounded-2xl border border-brand-cyan/15 bg-brand-cyan/6 p-5">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-brand-cyan" />
                  <h2 className="text-xs font-bold text-brand-deep">안전한 계정 연결</h2>
                </div>
                <ul className="mt-4 space-y-3 text-[11px] leading-5 text-brand-teal/70">
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                    비밀번호는 MomentsBase에 전달되거나 저장되지 않습니다.
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                    Google 동의 화면에서 허용할 권한을 직접 확인할 수 있습니다.
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                    언제든 이 페이지에서 연결을 해제할 수 있습니다.
                  </li>
                </ul>
              </section>

              <section className="rounded-2xl border border-brand-teal/10 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.035)]">
                <div className="flex items-center gap-2.5">
                  <LockKeyhole className="h-4 w-4 text-brand-teal" />
                  <h2 className="text-xs font-bold text-brand-deep">연결에 문제가 있나요?</h2>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-brand-teal/60">
                  상태를 새로 확인한 뒤에도 문제가 계속되면 Google 계정의 앱 권한을 확인해 주세요.
                </p>
                <button
                  type="button"
                  onClick={() => void loadConnection()}
                  disabled={Boolean(pendingAction)}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-teal transition-colors hover:text-brand-cyan disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  연결 상태 새로고침
                </button>
              </section>
            </aside>
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-brand-teal/15 bg-white px-4 py-3 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:px-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm">
                    <GoogleLogo className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xs font-bold text-brand-deep">Google Gmail</h2>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        연결됨
                      </span>
                    </div>
                    <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                      <span className="truncate font-semibold text-brand-deep">
                        {connection?.email || "이메일 정보 없음"}
                      </span>
                      <span className="flex items-center gap-1 text-brand-teal/55">
                        <Clock3 className="h-3 w-3" />
                        {formatConnectedAt(connection?.connectedAt ?? null)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 gap-2 pl-[52px] sm:pl-0">
                  <button
                    type="button"
                    onClick={() => void startConnection()}
                    disabled={Boolean(pendingAction)}
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-brand-teal/20 bg-white px-3 text-[11px] font-semibold text-brand-deep transition-all hover:border-brand-cyan/50 hover:bg-brand-cyan/5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isConnecting ? <LoaderCircle className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
                    계정 변경
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsConfirmingDisconnect(true)}
                    disabled={Boolean(pendingAction)}
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-[11px] font-semibold text-red-600 transition-all hover:bg-red-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Unplug className="h-3 w-3" />
                    연결 해제
                  </button>
                </div>
              </div>
            </section>

            <GmailComposer
              senderEmail={connection?.email ?? null}
              openOnMount={searchParams.get("compose") === "1"}
              onSent={() => {
                setMessageListVersion((version) => version + 1);
              }}
            />
            <SentGmailMessageList
              refreshKey={messageListVersion}
              view={messageHistoryView}
              onViewChange={changeMessageHistoryView}
              expandedIndividualMessageId={expandedIndividualMessageId}
              onToggleIndividualMessage={(messageId) =>
                updateMailUrl({
                  view: messageHistoryView === "pending" ? "pending" : "individual",
                  messageId:
                    expandedIndividualMessageId === messageId ? null : messageId,
                  bulkMessageId: null,
                  recipientMessageId: null,
                })
              }
              expandedBulkMessageId={expandedBulkMessageId}
              onToggleBulkMessage={(bulkMessageId) =>
                updateMailUrl({
                  view: "bulk",
                  messageId: null,
                  bulkMessageId:
                    expandedBulkMessageId === bulkMessageId ? null : bulkMessageId,
                  recipientMessageId: null,
                })
              }
              expandedBulkRecipientMessageId={expandedBulkRecipientMessageId}
              onToggleBulkRecipientMessage={(messageId) =>
                updateMailUrl({
                  view: "bulk",
                  messageId: null,
                  recipientMessageId:
                    expandedBulkRecipientMessageId === messageId ? null : messageId,
                })
              }
            />
          </>
        )}
      </main>

      {isConfirmingDisconnect && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/35 p-4 backdrop-blur-[2px]" role="presentation">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="disconnect-title"
            className="w-full max-w-sm animate-slideUp rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-600">
              <Unplug className="h-4 w-4" />
            </span>
            <h2 id="disconnect-title" className="mt-4 text-base font-bold text-brand-deep">Gmail 연결을 해제할까요?</h2>
            <p className="mt-2 text-xs leading-5 text-brand-teal/65">
              연결을 해제하면 MomentsBase에서 이 Gmail 계정에 접근할 수 없습니다. 필요할 때 다시 연결할 수 있습니다.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsConfirmingDisconnect(false)}
                disabled={isDisconnecting}
                className="h-9 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => void handleDisconnect()}
                disabled={isDisconnecting}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-red-600 px-3.5 text-xs font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDisconnecting && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
                {isDisconnecting ? "해제 중..." : "연결 해제"}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function MailPageFallback() {
  return (
    <div className="grid min-h-[440px] place-items-center">
      <LoaderCircle className="h-5 w-5 animate-spin text-brand-cyan" />
    </div>
  );
}
