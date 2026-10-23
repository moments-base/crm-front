"use client";

import {
  ChevronRight,
  CircleAlert,
  Inbox,
  LoaderCircle,
  MessageCircleReply,
  RefreshCw,
} from "lucide-react";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";
import { getCustomerAvatarClass } from "@/app/dashboard/_lib/customerPresentation";
import { useHomeGmailPendingReplies } from "@/app/dashboard/home/_hook/useHomeGmailPendingReplies";
import GmailMessageDetailPanel from "../../_components/GmailMessageDetailPanel";

type PendingGmailReplyListProps = {
  expandedMessageId: string | null;
  onToggleMessage: (messageId: string) => void;
};

const formatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : formatter.format(date);
}

function preview(body: string, html: boolean) {
  const plain = html ? body.replace(/<[^>]+>/g, " ") : body;
  return plain.replace(/\s+/g, " ").trim() || "내용 미리보기가 없습니다.";
}

export default function PendingGmailReplyList({
  expandedMessageId,
  onToggleMessage,
}: PendingGmailReplyListProps) {
  const { team } = useDashboard();
  const { pendingReplies, isLoading, hasError, reload } =
    useHomeGmailPendingReplies(team?.id);

  const selectedReply = pendingReplies.find(
    (reply) => reply.threadRootMessageId === expandedMessageId,
  );

  return (
    <>
      <section className="mt-3">
        <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-brand-deep">답장 필요</h2>
                {!isLoading && !hasError && (
                  <span className="rounded-full bg-brand-amber/12 px-2 py-0.5 text-xs font-bold text-brand-amber">
                    {pendingReplies.length}
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-brand-teal/60">
                마지막 메시지가 고객에게서 온 대화입니다.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void reload()}
            disabled={isLoading}
            aria-label="답장 필요 목록 새로고침"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-brand-teal/15 px-3 text-xs font-semibold text-brand-teal transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/5 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">새로고침</span>
          </button>
        </div>

        {isLoading ? (
          <div className="grid min-h-48 place-items-center">
            <LoaderCircle className="h-5 w-5 animate-spin text-brand-cyan" />
          </div>
        ) : hasError ? (
          <div className="grid min-h-48 place-items-center px-5 text-center">
            <div>
              <CircleAlert className="mx-auto h-6 w-6 text-red-500" />
              <p role="alert" className="mt-3 text-xs text-red-700">
                답장 필요 목록을 불러오지 못했습니다.
              </p>
            </div>
          </div>
        ) : pendingReplies.length === 0 ? (
          <div className="grid min-h-48 place-items-center px-5 text-center">
            <div>
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-brand-cyan/10 text-brand-teal">
                <Inbox className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-bold text-brand-deep">
                현재 답장할 이메일이 없어요
              </p>
              <p className="mt-1 text-xs text-brand-teal/55">
                새 답장이 도착하면 이 목록에 표시됩니다.
              </p>
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {pendingReplies.map((reply) => {
              const name =
                reply.customerName?.trim() ||
                reply.senderEmail.split("@", 1)[0] ||
                "고객";
              return (
                <li key={reply.messageId}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onToggleMessage(reply.threadRootMessageId)}
                    className="group grid w-full gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:px-6"
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full text-xs font-extrabold ${getCustomerAvatarClass(name)}`}
                    >
                      {name.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <strong className="truncate text-xs text-brand-deep">
                          {name}
                        </strong>
                        {reply.customerAffiliation && (
                          <span className="truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-mini font-semibold text-slate-500">
                            {reply.customerAffiliation}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block truncate text-xs font-semibold text-brand-teal/70">
                        {reply.subject || "제목 없음"}
                      </span>
                      <span className="mt-0.5 block truncate text-mini text-slate-500">
                        {preview(reply.body, reply.html)}
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-3 text-mini font-medium text-brand-teal/50 sm:justify-end">
                      {formatDate(reply.receivedAt)}
                      <ChevronRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-cyan" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      {selectedReply && (
        <GmailMessageDetailPanel
          messageId={selectedReply.threadRootMessageId}
          subject={selectedReply.subject}
          senderEmail={selectedReply.senderEmail}
          recipients={selectedReply.to}
          cc={selectedReply.cc}
          timestamp={selectedReply.receivedAt}
          timestampLabel="받은 시각"
          onClose={() => onToggleMessage(selectedReply.threadRootMessageId)}
          onReplySent={() => void reload()}
        />
      )}
    </>
  );
}
