"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  CircleAlert,
  Eye,
  LoaderCircle,
  Mail,
  MessageCircleReply,
  RefreshCw,
  Users,
} from "lucide-react";
import type { GmailMessageListResponse } from "@/types/mail";
import { useGmailBulkMessageDetail } from "../_hook/useGmailBulkMessages";
import GmailConversationPanel from "./GmailConversationPanel";

interface GmailBulkMessageDetailsProps {
  bulkMessageId: string;
  refreshKey: number;
  expandedMessageId: string | null;
  onToggleMessage: (messageId: string) => void;
}

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function getRecipientSummary(message: GmailMessageListResponse) {
  const recipients = [...message.to, ...message.cc, ...message.bcc];
  if (recipients.length === 0) return "수신자 정보 없음";
  if (recipients.length === 1) return recipients[0];
  return `${recipients[0]} 외 ${recipients.length - 1}명`;
}

export default function GmailBulkMessageDetails({
  bulkMessageId,
  refreshKey,
  expandedMessageId,
  onToggleMessage,
}: GmailBulkMessageDetailsProps) {
  const { detail, isLoading, error, loadDetail } = useGmailBulkMessageDetail(
    bulkMessageId,
    refreshKey,
  );
  const [repliedMessageIds, setRepliedMessageIds] = useState<Set<string>>(
    () => new Set(),
  );

  const messages = useMemo(
    () =>
      [...(detail?.messages ?? [])].sort((left, right) =>
        right.sentAt.localeCompare(left.sentAt),
      ),
    [detail],
  );
  const openedCount = messages.filter((message) => message.opened).length;
  const replyCount = messages.filter(
    (message) => message.hasReply || repliedMessageIds.has(message.messageId),
  ).length;
  const openRate = messages.length
    ? Math.round((openedCount / messages.length) * 100)
    : 0;

  if (isLoading && !detail) {
    return (
      <div className="grid min-h-32 place-items-center text-center">
        <span className="flex items-center gap-2 text-xs text-brand-teal/60">
          <LoaderCircle className="h-4 w-4 animate-spin text-brand-cyan" />
          수신자별 결과를 불러오고 있어요.
        </span>
      </div>
    );
  }

  if (error && !detail) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
        <CircleAlert className="mx-auto h-5 w-5 text-red-500" />
        <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>
        <button type="button" onClick={() => void loadDetail()} className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-red-700 ring-1 ring-red-200">
          <RefreshCw className="h-3 w-3" />
          다시 불러오기
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold text-brand-teal/60">수신자별 발송 결과</p>
        <button type="button" onClick={() => void loadDetail()} disabled={isLoading} aria-label="수신자별 발송 결과 새로고침" className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white hover:text-brand-teal disabled:opacity-50">
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
      )}

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <SummaryCard icon={Users} label="전체 발송" value={`${messages.length}명`} />
        <SummaryCard icon={Eye} label="열람 추정" value={`${openedCount}명 · ${openRate}%`} tone="emerald" />
        <SummaryCard icon={MessageCircleReply} label="답장" value={`${replyCount}명`} tone="amber" />
      </div>

      {messages.length === 0 ? (
        <p className="mt-4 rounded-xl border border-slate-200 bg-white p-5 text-center text-xs text-slate-500">이 발송 묶음에 포함된 메일이 없습니다.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {messages.map((message) => {
            const expanded = expandedMessageId === message.messageId;
            const hasReply = message.hasReply || repliedMessageIds.has(message.messageId);

            return (
              <li key={message.messageId} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button type="button" aria-expanded={expanded} aria-controls={`recipient-message-${message.messageId}`} onClick={() => onToggleMessage(message.messageId)} className="group grid w-full gap-2 px-4 py-3 text-left hover:bg-slate-50 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                      <span className="truncate text-xs font-semibold text-brand-deep">{getRecipientSummary(message)}</span>
                      {hasReply && <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">답장 있음</span>}
                    </span>
                    <span className="mt-1 block truncate pl-5 text-[10px] text-slate-400">{message.subject || "제목 없음"}</span>
                  </span>
                  <span className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${message.opened ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                      <Eye className="h-3 w-3" />
                      {message.opened ? `${message.openCount}회 열람` : "미열람"}
                    </span>
                    <time className="text-[10px] text-slate-400" dateTime={message.sentAt}>{formatDate(message.sentAt)}</time>
                    <ChevronDown className={`h-4 w-4 text-slate-300 transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {expanded && (
                  <article id={`recipient-message-${message.messageId}`} className="border-t border-slate-100 bg-slate-50/70 px-4 py-4">
                    <dl className="grid gap-x-5 gap-y-2 text-xs sm:grid-cols-[72px_minmax(0,1fr)]">
                      <MessageMeta label="보낸 사람" values={[message.senderEmail]} />
                      <MessageMeta label="받는 사람" values={message.to} />
                      {message.cc.length > 0 && <MessageMeta label="참조" values={message.cc} />}
                      {message.bcc.length > 0 && <MessageMeta label="숨은 참조" values={message.bcc} />}
                      <dt className="font-semibold text-brand-teal/60">보낸 시각</dt>
                      <dd className="text-slate-700">{formatDate(message.sentAt)}</dd>
                    </dl>
                    <div className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-700">
                      {message.body || "내용 없음"}
                    </div>
                    <GmailConversationPanel
                      messageId={message.messageId}
                      onReplySent={() => {
                        setRepliedMessageIds((current) => {
                          const next = new Set(current);
                          next.add(message.messageId);
                          return next;
                        });
                      }}
                    />
                  </article>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

interface SummaryCardProps {
  icon: typeof Users;
  label: string;
  value: string;
  tone?: "default" | "emerald" | "amber";
}

function SummaryCard({ icon: Icon, label, value, tone = "default" }: SummaryCardProps) {
  const toneClass = tone === "emerald"
    ? "bg-emerald-50 text-emerald-700"
    : tone === "amber"
      ? "bg-amber-50 text-amber-700"
      : "bg-brand-cyan/10 text-brand-teal";

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${toneClass}`}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div>
        <p className="text-[10px] text-slate-400">{label}</p>
        <p className="mt-0.5 text-xs font-bold text-brand-deep">{value}</p>
      </div>
    </div>
  );
}

function MessageMeta({ label, values }: { label: string; values: string[] }) {
  return (
    <>
      <dt className="font-semibold text-brand-teal/60">{label}</dt>
      <dd className="flex flex-wrap gap-1.5 text-slate-700">
        {values.length > 0 ? (
          values.map((value) => (
            <span key={value} className="break-all rounded-md bg-white px-2 py-1 ring-1 ring-slate-200">{value}</span>
          ))
        ) : (
          <span className="text-slate-400">없음</span>
        )}
      </dd>
    </>
  );
}
