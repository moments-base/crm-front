"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock3,
  LoaderCircle,
  MessageCircleReply,
  RefreshCw,
  Unplug,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { GmailConnectionResponse } from "@/types/mail";
import GmailComposer, { useGmailComposer } from "./GmailComposer";
import GmailComposerLauncher from "./GmailComposerLauncher";
import GoogleLogo from "./GoogleLogo";

type ConnectedMailContentProps = {
  children: ReactNode;
  connection: GmailConnectionResponse;
  isConnecting: boolean;
  isDisconnecting: boolean;
  isComposerOpen: boolean;
  onChangeAccount: () => void;
  onDisconnect: () => Promise<boolean>;
  onMessageSent: () => void;
};

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatConnectedAt(value: string | null) {
  if (!value) return "연결 시간 정보 없음";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : `${dateFormatter.format(date)} 연결`;
}

export default function ConnectedMailContent({
  children,
  connection,
  isConnecting,
  isDisconnecting,
  isComposerOpen,
  onChangeAccount,
  onDisconnect,
  onMessageSent,
}: ConnectedMailContentProps) {
  const [isConfirmingDisconnect, setIsConfirmingDisconnect] = useState(false);
  const pathname = usePathname();

  const handleDisconnect = async () => {
    if (await onDisconnect()) setIsConfirmingDisconnect(false);
  };

  return (
    <>
      <section className="rounded-2xl border border-brand-teal/15 bg-white px-4 py-3 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm">
              <GoogleLogo className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold text-brand-deep">
                  Google Gmail
                </h2>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-mini font-bold text-emerald-700 ring-1 ring-emerald-200">
                  연결됨
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-mini">
                <span className="truncate font-semibold text-brand-deep">
                  {connection.email || "이메일 정보 없음"}
                </span>
                <span className="flex items-center gap-1 text-brand-teal/55">
                  <Clock3 className="h-3 w-3" />
                  {formatConnectedAt(connection.connectedAt)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 gap-2 pl-13 sm:pl-0">
            <button
              type="button"
              onClick={onChangeAccount}
              disabled={isConnecting || isDisconnecting}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-brand-teal/20 bg-white px-3 text-mini font-semibold text-brand-deep disabled:opacity-50"
            >
              {isConnecting ? (
                <LoaderCircle className="h-3 w-3 animate-spin" />
              ) : (
                <RefreshCw className="h-3 w-3" />
              )}
              계정 변경
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmingDisconnect(true)}
              disabled={isConnecting || isDisconnecting}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-mini font-semibold text-red-600 disabled:opacity-50"
            >
              <Unplug className="h-3 w-3" />
              연결 해제
            </button>
          </div>
        </div>
      </section>
      <GmailComposer
        senderEmail={connection.email}
        openOnMount={isComposerOpen}
        onSent={onMessageSent}
      >
        <MailNavigation pathname={pathname} />
      </GmailComposer>
      {children}
      {isConfirmingDisconnect && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/35 p-4 backdrop-blur-[2px]">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="disconnect-title"
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <Unplug className="h-5 w-5 text-red-600" />
            <h2
              id="disconnect-title"
              className="mt-4 text-base font-bold text-brand-deep"
            >
              Gmail 연결을 해제할까요?
            </h2>
            <p className="mt-2 text-xs leading-5 text-brand-teal/65">
              연결을 해제하면 이 계정으로 메일을 보내거나 관리할 수 없습니다.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsConfirmingDisconnect(false)}
                disabled={isDisconnecting}
                className="h-9 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-600"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => void handleDisconnect()}
                disabled={isDisconnecting}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-red-600 px-3.5 text-xs font-semibold text-white disabled:opacity-50"
              >
                {isDisconnecting && (
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                )}
                연결 해제
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function MailNavigation({ pathname }: { pathname: string }) {
  const { openButtonRef, openComposer, successMessage } = useGmailComposer();
  const tabs = [
    {
      href: "/dashboard/mail/pending",
      label: "답장 필요",
      icon: MessageCircleReply,
    },
    {
      href: "/dashboard/mail/individual",
      label: "개별 대화",
      icon: UserRound,
    },
    {
      href: "/dashboard/mail/campaigns",
      label: "캠페인",
      icon: UsersRound,
    },
  ];

  return (
    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <nav
        role="tablist"
        aria-label="이메일 발송 이력 구분"
        className="grid rounded-2xl border border-brand-teal/15 bg-white p-1.5 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:w-fit sm:grid-cols-3"
      >
        {tabs.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              role="tab"
              aria-selected={active}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${active ? "bg-brand-deep text-white shadow-sm" : "text-brand-teal hover:bg-brand-cyan/5"}`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${active ? "text-brand-cyan" : "text-brand-teal/60"}`}
              />
              <span>
                <span className="block text-xs font-bold">{label}</span>
              </span>
            </Link>
          );
        })}
      </nav>
      <GmailComposerLauncher
        successMessage={successMessage}
        openButtonRef={openButtonRef}
        onOpen={openComposer}
      />
    </div>
  );
}
