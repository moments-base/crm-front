"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  CircleAlert,
  Eye,
  Inbox,
  LoaderCircle,
  MailCheck,
  RefreshCw,
} from "lucide-react";
import type { GmailMessageListResponse } from "@/types/mail";
import { useSentGmailMessages } from "../_hook/useSentGmailMessages";
import GmailConversationPanel from "./GmailConversationPanel";

interface IndividualGmailMessageListProps {
  refreshKey?: number;
  expandedMessageId: string | null;
  onToggleMessage: (messageId: string) => void;
}

const sentAtFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const openedAtFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatDate(value: string, formatter = sentAtFormatter) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : formatter.format(date);
}

function getRecipientSummary(message: GmailMessageListResponse) {
  const recipients = [...message.to, ...message.cc, ...message.bcc];
  if (recipients.length === 0) return "수신자 정보 없음";
  if (recipients.length === 1) return recipients[0];
  return `${recipients[0]} 외 ${recipients.length - 1}명`;
}

function getBodyPreview(body: string, html: boolean) {
  const normalized = html
    ? body
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<[^>]+>/g, " ")
    : body;

  return normalized.replace(/\s+/g, " ").trim() || "내용 없음";
}

export default function IndividualGmailMessageList({
  refreshKey = 0,
  expandedMessageId,
  onToggleMessage,
}: IndividualGmailMessageListProps) {
  const { messages, isLoading, error, loadMessages } =
    useSentGmailMessages(refreshKey);
  const [repliedMessageIds, setRepliedMessageIds] = useState<Set<string>>(
    () => new Set(),
  );

  const sortedMessages = useMemo(
    () =>
      [...messages].sort((left, right) =>
        right.sentAt.localeCompare(left.sentAt),
      ),
    [messages],
  );

  return (
    <section className="mt-3 overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
            <MailCheck className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-brand-deep">개별 이메일 대화</h2>
              {!isLoading && !error && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500">{messages.length}</span>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-brand-teal/60">개별 메일의 열람 추정치와 전체 대화 내용을 확인합니다.</p>
          </div>
        </div>
        <button type="button" onClick={() => void loadMessages()} disabled={isLoading} aria-label="개인 발송 내역 새로고침" className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-teal/15 px-3 text-xs font-semibold text-brand-teal transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/5 disabled:opacity-50">
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">새로고침</span>
        </button>
      </div>

      {isLoading ? (
        <ListState icon={<LoaderCircle className="h-5 w-5 animate-spin text-brand-cyan" />} text="개인 발송 내역을 불러오고 있어요." />
      ) : error ? (
        <div className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div className="max-w-sm">
            <CircleAlert className="mx-auto h-6 w-6 text-red-500" />
            <p role="alert" className="mt-3 text-xs text-red-700">{error}</p>
            <button type="button" onClick={() => void loadMessages()} className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white hover:bg-brand-teal">
              <RefreshCw className="h-3.5 w-3.5" /> 다시 불러오기
            </button>
          </div>
        </div>
      ) : sortedMessages.length === 0 ? (
        <ListState icon={<Inbox className="h-5 w-5 text-slate-400" />} title="아직 개별 대화가 없어요" text="고객에게 보낸 메일과 이어진 대화가 여기에 표시됩니다." />
      ) : (
        <ul className="divide-y divide-slate-100">
          {sortedMessages.map((message) => {
            const expanded = expandedMessageId === message.messageId;
            const hasReply = message.hasReply || repliedMessageIds.has(message.messageId);
            const openedAt = Array.isArray(message.openedAt) ? message.openedAt : [];

            return (
              <li key={message.messageId}>
                <button type="button" aria-expanded={expanded} aria-controls={`individual-message-${message.messageId}`} onClick={() => onToggleMessage(message.messageId)} className="group grid w-full gap-2 px-5 py-4 text-left hover:bg-slate-50/80 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-6">
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-xs font-bold text-brand-deep">{message.subject || "제목 없음"}</span>
                      {hasReply && <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">답장 있음</span>}
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-500">{getRecipientSummary(message)}<span className="mx-1.5 text-slate-300">·</span>{getBodyPreview(message.body, message.html)}</span>
                  </span>
                  <span className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${message.opened ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}><Eye className="h-3 w-3" />{message.opened ? `${message.openCount}회 열람` : "미열람"}</span>
                    <time className="text-xs text-slate-400" dateTime={message.sentAt}>{formatDate(message.sentAt)}</time>
                    <ChevronDown className={`h-4 w-4 text-slate-300 transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {expanded && (
                  <article id={`individual-message-${message.messageId}`} className="border-t border-slate-100 bg-slate-50/60 px-5 py-5 sm:px-6">
                    <dl className="grid gap-x-6 gap-y-3 text-xs sm:grid-cols-[80px_minmax(0,1fr)]">
                      <MessageMeta label="보낸 사람" values={[message.senderEmail]} />
                      <MessageMeta label="받는 사람" values={message.to} />
                      {message.cc.length > 0 && <MessageMeta label="참조" values={message.cc} />}
                      {message.bcc.length > 0 && <MessageMeta label="숨은 참조" values={message.bcc} />}
                      <dt className="font-semibold text-brand-teal/60">보낸 시각</dt>
                      <dd className="text-slate-700">{formatDate(message.sentAt)}</dd>
                    </dl>
                    {openedAt.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        {openedAt.map((date, index) => <span key={`${date}-${index}`} className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-700">{formatDate(date, openedAtFormatter)}</span>)}
                      </div>
                    )}
                    <GmailConversationPanel messageId={message.messageId} onReplySent={() => setRepliedMessageIds((current) => new Set(current).add(message.messageId))} />
                  </article>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function ListState({ icon, title, text }: { icon: React.ReactNode; title?: string; text: string }) {
  return <div className="grid min-h-48 place-items-center px-5 py-10 text-center"><div><span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-slate-100">{icon}</span>{title && <p className="mt-3 text-sm font-bold text-brand-deep">{title}</p>}<p className={`${title ? "mt-1" : "mt-3"} text-xs text-brand-teal/55`}>{text}</p></div></div>;
}

function MessageMeta({ label, values }: { label: string; values: string[] }) {
  return <><dt className="font-semibold text-brand-teal/60">{label}</dt><dd className="flex flex-wrap gap-1.5 text-slate-700">{values.length > 0 ? values.map((value) => <span key={value} className="break-all rounded-md bg-white px-2 py-1 ring-1 ring-slate-200">{value}</span>) : <span className="text-slate-400">없음</span>}</dd></>;
}
