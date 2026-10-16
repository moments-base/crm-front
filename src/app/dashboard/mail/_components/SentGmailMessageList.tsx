"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  CircleAlert,
  Eye,
  Inbox,
  LoaderCircle,
  MailCheck,
  MessageCircleReply,
  RefreshCw,
} from "lucide-react";
import type { GmailMessageListResponse } from "@/types/mail";
import { useSentGmailMessages } from "../_hook/useSentGmailMessages";
import GmailConversationPanel from "./GmailConversationPanel";

interface SentGmailMessageListProps {
  refreshKey?: number;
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
    ? body.replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<[^>]+>/g, " ")
    : body;

  return normalized.replace(/\s+/g, " ").trim() || "내용 없음";
}

export default function SentGmailMessageList({
  refreshKey = 0,
}: SentGmailMessageListProps) {
  const { messages, isLoading, error, loadMessages } =
    useSentGmailMessages(refreshKey);
  const [expandedMessageId, setExpandedMessageId] = useState<string | null>(null);
  const [repliedMessageIds, setRepliedMessageIds] = useState<Set<string>>(
    () => new Set(),
  );

  const sortedMessages = useMemo(
    () =>
      [...messages].sort((left, right) => {
        const rightTime = new Date(right.sentAt).getTime();
        const leftTime = new Date(left.sentAt).getTime();
        if (Number.isNaN(rightTime) || Number.isNaN(leftTime)) return 0;
        return rightTime - leftTime;
      }),
    [messages],
  );

  return (
    <section className="mt-5 overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
            <MailCheck className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-brand-deep">보낸 메일</h2>
              {!isLoading && !error && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500">
                  {messages.length}
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-brand-teal/60">
              발송 기록과 수신자의 열람 여부를 확인합니다.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void loadMessages()}
          disabled={isLoading}
          aria-label="보낸 메일 새로고침"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-teal/15 px-3 text-xs font-semibold text-brand-teal transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">새로고침</span>
        </button>
      </div>

      {isLoading ? (
        <div
          aria-busy="true"
          aria-live="polite"
          className="grid min-h-48 place-items-center px-5 py-10 text-center"
        >
          <div>
            <LoaderCircle className="mx-auto h-5 w-5 animate-spin text-brand-cyan" />
            <p className="mt-3 text-xs text-brand-teal/60">보낸 메일을 불러오고 있어요.</p>
          </div>
        </div>
      ) : error ? (
        <div className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div className="max-w-sm">
            <CircleAlert className="mx-auto h-6 w-6 text-red-500" />
            <p role="alert" className="mt-3 text-xs leading-5 text-red-700">
              {error}
            </p>
            <button
              type="button"
              onClick={() => void loadMessages()}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white hover:bg-brand-teal"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              다시 불러오기
            </button>
          </div>
        </div>
      ) : sortedMessages.length === 0 ? (
        <div className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div>
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-400">
              <Inbox className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-bold text-brand-deep">아직 보낸 메일이 없어요</p>
            <p className="mt-1 text-xs text-brand-teal/55">
              위에서 첫 메일을 보내면 여기에 기록됩니다.
            </p>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {sortedMessages.map((message) => {
            const expanded = expandedMessageId === message.messageId;
            const openedAt = Array.isArray(message.openedAt) ? message.openedAt : [];

            return (
              <li key={message.messageId}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`message-${message.messageId}`}
                  onClick={() =>
                    setExpandedMessageId(expanded ? null : message.messageId)
                  }
                  className="group grid w-full gap-2 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-6"
                >
                  <span className="min-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-xs font-bold text-brand-deep">
                        {message.subject || "제목 없음"}
                      </span>
                      {message.html && (
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                          HTML
                        </span>
                      )}
                      {(message.hasReply || repliedMessageIds.has(message.messageId)) && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">
                          <MessageCircleReply className="h-3 w-3" />
                          답장 있음
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-500">
                      {getRecipientSummary(message)}
                      <span className="mx-1.5 text-slate-300">·</span>
                      {getBodyPreview(message.body, message.html)}
                    </span>
                  </span>

                  <span className="flex items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${
                        message.opened
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      {message.opened ? `${message.openCount}회 열람` : "미열람"}
                    </span>
                    <span className="text-xs text-slate-400 sm:min-w-28 sm:text-right">
                      {formatDate(message.sentAt)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:text-brand-teal ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {expanded && (
                  <article
                    id={`message-${message.messageId}`}
                    className="animate-fadeIn border-t border-slate-100 bg-slate-50/60 px-5 py-5 sm:px-6"
                  >
                    <dl className="grid gap-x-6 gap-y-3 text-xs sm:grid-cols-[80px_minmax(0,1fr)]">
                      <MessageMeta label="보낸 사람" values={[message.senderEmail]} />
                      <MessageMeta label="받는 사람" values={message.to} />
                      {message.cc.length > 0 && <MessageMeta label="참조" values={message.cc} />}
                      {message.bcc.length > 0 && <MessageMeta label="숨은 참조" values={message.bcc} />}
                      <dt className="font-semibold text-brand-teal/60">보낸 시각</dt>
                      <dd className="text-slate-700">{formatDate(message.sentAt)}</dd>
                    </dl>

                    {openedAt.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-start gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 py-1 font-bold text-emerald-700">
                          <Eye className="h-3 w-3" />
                          열람 기록
                        </span>
                        {openedAt.map((date, index) => (
                          <span
                            key={`${date}-${index}`}
                            className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-700 ring-1 ring-emerald-200"
                          >
                            {formatDate(date, openedAtFormatter)}
                          </span>
                        ))}
                      </div>
                    )}

                    <GmailConversationPanel
                      messageId={message.messageId}
                      onReplySent={() =>
                        setRepliedMessageIds((current) => {
                          const next = new Set(current);
                          next.add(message.messageId);
                          return next;
                        })
                      }
                    />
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

interface MessageMetaProps {
  label: string;
  values: string[];
}

function MessageMeta({ label, values }: MessageMetaProps) {
  return (
    <>
      <dt className="font-semibold text-brand-teal/60">{label}</dt>
      <dd className="flex flex-wrap gap-1.5 text-slate-700">
        {values.length > 0 ? (
          values.map((value) => (
            <span key={value} className="break-all rounded-md bg-white px-2 py-1 ring-1 ring-slate-200">
              {value}
            </span>
          ))
        ) : (
          <span className="text-slate-400">없음</span>
        )}
      </dd>
    </>
  );
}
