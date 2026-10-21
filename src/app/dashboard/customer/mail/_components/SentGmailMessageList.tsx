"use client";

import { useMemo } from "react";
import {
  ChevronDown,
  CircleAlert,
  Inbox,
  Layers3,
  LoaderCircle,
  RefreshCw,
  Send,
  UserRound,
  UsersRound,
  MessageCircleReply,
} from "lucide-react";
import { useGmailBulkMessages } from "../_hook/useGmailBulkMessages";
import GmailBulkMessageDetails from "./GmailBulkMessageDetails";
import IndividualGmailMessageList from "./IndividualGmailMessageList";
import PendingGmailReplyList from "./PendingGmailReplyList";

interface SentGmailMessageListProps {
  refreshKey?: number;
  view: MessageHistoryView;
  onViewChange: (view: MessageHistoryView) => void;
  expandedIndividualMessageId: string | null;
  onToggleIndividualMessage: (messageId: string) => void;
  expandedBulkMessageId: string | null;
  onToggleBulkMessage: (bulkMessageId: string) => void;
  expandedBulkRecipientMessageId: string | null;
  onToggleBulkRecipientMessage: (messageId: string) => void;
}

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

export type MessageHistoryView = "pending" | "individual" | "bulk";

export default function SentGmailMessageList({
  refreshKey = 0,
  view,
  onViewChange,
  expandedIndividualMessageId,
  onToggleIndividualMessage,
  expandedBulkMessageId,
  onToggleBulkMessage,
  expandedBulkRecipientMessageId,
  onToggleBulkRecipientMessage,
}: SentGmailMessageListProps) {
  return (
    <>
      <nav
        role="tablist"
        aria-label="이메일 발송 내역 구분"
        className="mt-5 grid rounded-2xl border border-brand-teal/15 bg-white p-1.5 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:w-fit sm:grid-cols-3"
      >
        <HistoryTab
          active={view === "pending"}
          icon={MessageCircleReply}
          label="답장 필요"
          description="지금 처리할 대화"
          onClick={() => onViewChange("pending")}
        />
        <HistoryTab
          active={view === "individual"}
          icon={UserRound}
          label="개별 대화"
          description="수신·발신 스레드"
          onClick={() => onViewChange("individual")}
        />
        <HistoryTab
          active={view === "bulk"}
          icon={UsersRound}
          label="캠페인"
          description="일괄 발송과 성과"
          onClick={() => onViewChange("bulk")}
        />
      </nav>

      {view === "pending" ? (
        <PendingGmailReplyList
          expandedMessageId={expandedIndividualMessageId}
          onToggleMessage={onToggleIndividualMessage}
        />
      ) : view === "individual" ? (
        <IndividualGmailMessageList
          refreshKey={refreshKey}
          expandedMessageId={expandedIndividualMessageId}
          onToggleMessage={onToggleIndividualMessage}
        />
      ) : (
        <GmailBulkMessageList
          refreshKey={refreshKey}
          expandedBulkMessageId={expandedBulkMessageId}
          onToggleBulkMessage={onToggleBulkMessage}
          expandedRecipientMessageId={expandedBulkRecipientMessageId}
          onToggleRecipientMessage={onToggleBulkRecipientMessage}
        />
      )}
    </>
  );
}

interface HistoryTabProps {
  active: boolean;
  icon: typeof UserRound;
  label: string;
  description: string;
  onClick: () => void;
}

function HistoryTab({
  active,
  icon: Icon,
  label,
  description,
  onClick,
}: HistoryTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
        active
          ? "bg-brand-deep text-white shadow-sm"
          : "text-brand-teal hover:bg-brand-cyan/5"
      }`}
    >
      <Icon className={`h-4 w-4 shrink-0 ${active ? "text-brand-cyan" : "text-brand-teal/60"}`} />
      <span>
        <span className="block text-xs font-bold">{label}</span>
        <span className={`mt-0.5 block text-[10px] ${active ? "text-white/60" : "text-brand-teal/50"}`}>
          {description}
        </span>
      </span>
    </button>
  );
}

function GmailBulkMessageList({
  refreshKey = 0,
  expandedBulkMessageId,
  onToggleBulkMessage,
  expandedRecipientMessageId,
  onToggleRecipientMessage,
}: {
  refreshKey?: number;
  expandedBulkMessageId: string | null;
  onToggleBulkMessage: (bulkMessageId: string) => void;
  expandedRecipientMessageId: string | null;
  onToggleRecipientMessage: (messageId: string) => void;
}) {
  const { bulkMessages, isLoading, error, loadBulkMessages } =
    useGmailBulkMessages(refreshKey);

  const sortedBulkMessages = useMemo(
    () =>
      [...bulkMessages].sort((left, right) => {
        const rightTime = new Date(right.createdAt).getTime();
        const leftTime = new Date(left.createdAt).getTime();
        if (Number.isNaN(rightTime) || Number.isNaN(leftTime)) return 0;
        return rightTime - leftTime;
      }),
    [bulkMessages],
  );

  return (
    <section className="mt-3 overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
            <Layers3 className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-brand-deep">캠페인 발송 내역</h2>
              {!isLoading && !error && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500">
                  {bulkMessages.length}
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-brand-teal/60">
              캠페인별 결과와 수신자별 열람 추정치·답장 상태를 확인합니다.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void loadBulkMessages()}
          disabled={isLoading}
          aria-label="이메일 발송 내역 새로고침"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-teal/15 px-3 text-xs font-semibold text-brand-teal transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">새로고침</span>
        </button>
      </div>

      {isLoading ? (
        <div aria-busy="true" aria-live="polite" className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div>
            <LoaderCircle className="mx-auto h-5 w-5 animate-spin text-brand-cyan" />
            <p className="mt-3 text-xs text-brand-teal/60">발송 내역을 불러오고 있어요.</p>
          </div>
        </div>
      ) : error ? (
        <div className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div className="max-w-sm">
            <CircleAlert className="mx-auto h-6 w-6 text-red-500" />
            <p role="alert" className="mt-3 text-xs leading-5 text-red-700">{error}</p>
            <button type="button" onClick={() => void loadBulkMessages()} className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white hover:bg-brand-teal">
              <RefreshCw className="h-3.5 w-3.5" />
              다시 불러오기
            </button>
          </div>
        </div>
      ) : sortedBulkMessages.length === 0 ? (
        <div className="grid min-h-48 place-items-center px-5 py-10 text-center">
          <div>
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-400">
              <Inbox className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-bold text-brand-deep">아직 발송 내역이 없어요</p>
            <p className="mt-1 text-xs text-brand-teal/55">일괄 메일을 보내면 캠페인이 여기에 표시됩니다.</p>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {sortedBulkMessages.map((bulkMessage) => {
            const expanded = expandedBulkMessageId === bulkMessage.bulkMessageId;

            return (
              <li key={bulkMessage.bulkMessageId}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`bulk-message-${bulkMessage.bulkMessageId}`}
                  onClick={() => onToggleBulkMessage(bulkMessage.bulkMessageId)}
                  className="group grid w-full gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-6"
                >
                  <span className="min-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-cyan/10 px-2 py-0.5 text-[10px] font-bold text-brand-teal">
                        <Send className="h-3 w-3" />
                        캠페인
                      </span>
                      <span className="truncate text-xs font-bold text-brand-deep">
                        {bulkMessage.title || "제목 없음"}
                      </span>
                    </span>
                    <span className="mt-1.5 block truncate text-xs text-slate-500">
                      {bulkMessage.description || "설명 없음"}
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-3 sm:justify-end">
                    <time className="text-xs text-slate-400" dateTime={bulkMessage.createdAt}>
                      {formatDate(bulkMessage.createdAt)}
                    </time>
                    <ChevronDown className={`h-4 w-4 text-slate-300 transition-transform group-hover:text-brand-teal ${expanded ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {expanded && (
                  <div id={`bulk-message-${bulkMessage.bulkMessageId}`} className="animate-fadeIn border-t border-slate-100 bg-slate-50/60 px-4 py-5 sm:px-6">
                    <GmailBulkMessageDetails
                      bulkMessageId={bulkMessage.bulkMessageId}
                      refreshKey={refreshKey}
                      expandedMessageId={expandedRecipientMessageId}
                      onToggleMessage={onToggleRecipientMessage}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
