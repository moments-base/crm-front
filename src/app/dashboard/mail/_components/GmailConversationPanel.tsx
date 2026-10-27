"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  LoaderCircle,
  MessagesSquare,
  RefreshCw,
  Reply,
  Send,
} from "lucide-react";
import type { GmailConversationMessage } from "@/types/mail";
import { useGmailConversation } from "../_hook/useGmailConversation";
import {
  getGmailMessageErrorMessage,
  sendGmailReply,
} from "../_lib/gmailMessages";
import { useDashboard } from "../../_context/DashboardContext";

interface GmailConversationPanelProps {
  messageId: string;
  onReplySent?: () => void | Promise<void>;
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

function recipientSummary(message: GmailConversationMessage) {
  const recipients = [...message.to, ...message.cc];
  return recipients.length > 0 ? recipients.join(", ") : "수신자 정보 없음";
}

export default function GmailConversationPanel({
  messageId,
  onReplySent,
}: GmailConversationPanelProps) {
  const { team } = useDashboard();
  const { conversation, isLoading, error, loadConversation } =
    useGmailConversation(messageId);
  const [body, setBody] = useState("");
  const [html, setHtml] = useState(false);
  const [replyAll, setReplyAll] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [replyError, setReplyError] = useState("");
  const [replyRecipientCount, setReplyRecipientCount] = useState<number | null>(
    null,
  );

  const messages = useMemo(
    () =>
      [...(conversation?.messages ?? [])].sort((left, right) => {
        if (left.replyOrder != null && right.replyOrder != null) {
          return left.replyOrder - right.replyOrder;
        }

        const leftTime = new Date(left.sentAt).getTime();
        const rightTime = new Date(right.sentAt).getTime();
        if (Number.isNaN(leftTime) || Number.isNaN(rightTime)) return 0;
        return leftTime - rightTime;
      }),
    [conversation],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedBody = body.trim();

    if (!trimmedBody || isSending || !team) return;

    setIsSending(true);
    setReplyError("");
    setReplyRecipientCount(null);

    try {
      const sentReplies = await sendGmailReply(team.id, messageId, {
        body: trimmedBody,
        html,
        replyAll,
      });
      setBody("");
      setHtml(false);
      setReplyRecipientCount(sentReplies.length);
      await loadConversation();
      await onReplySent?.();
    } catch (sendError) {
      setReplyError(
        getGmailMessageErrorMessage(
          sendError,
          "답장을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="mt-5 border-t border-slate-200 pt-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessagesSquare className="h-4 w-4 text-brand-cyan" />
          <h3 className="text-xs font-bold text-brand-deep">메일 대화</h3>
          {!isLoading && !error && (
            <span className="rounded-full bg-white px-2 py-0.5 text-mini font-bold text-slate-500 ring-1 ring-slate-200">
              {messages.length}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => void loadConversation()}
          disabled={isLoading}
          aria-label="메일 대화 새로고침"
          className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white hover:text-brand-teal disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      {isLoading && !conversation ? (
        <div className="grid min-h-28 place-items-center">
          <span className="flex items-center gap-2 text-xs text-brand-teal/60">
            <LoaderCircle className="h-4 w-4 animate-spin text-brand-cyan" />
            대화를 불러오고 있어요.
          </span>
        </div>
      ) : error && !conversation ? (
        <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
          <p role="alert" className="text-xs text-red-700">
            {error}
          </p>
          <button
            type="button"
            onClick={() => void loadConversation()}
            className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-red-700 ring-1 ring-red-200"
          >
            <RefreshCw className="h-3 w-3" />
            다시 불러오기
          </button>
        </div>
      ) : (
        <>
          {error && (
            <p
              role="alert"
              className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </p>
          )}

          <ol className="mt-4 space-y-3">
            {messages.map((message) => {
              const outgoing = message.direction === "OUTGOING";

              return (
                <li
                  key={message.id}
                  className={`flex ${outgoing ? "justify-end" : "justify-start"}`}
                >
                  <article
                    className={`max-w-[88%] rounded-2xl border px-4 py-3 shadow-sm ${outgoing ? "rounded-tr-md border-brand-cyan/25 bg-brand-cyan/10" : "rounded-tl-md border-slate-200 bg-white"}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-mini font-bold ${
                              outgoing
                                ? "bg-brand-cyan/10 text-brand-teal"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {outgoing ? "보냄" : "받음"}
                          </span>
                          {message.html && (
                            <span className="text-mini font-bold text-slate-400">
                              HTML
                            </span>
                          )}
                        </div>
                        <p className="mt-2 break-all text-xs font-semibold text-brand-deep">
                          {message.from}
                        </p>
                        <p className="mt-0.5 break-all text-mini text-slate-500">
                          받는 사람 {recipientSummary(message)}
                        </p>
                      </div>
                      <time
                        className="shrink-0 text-mini text-slate-400"
                        dateTime={message.sentAt}
                      >
                        {formatDate(message.sentAt)}
                      </time>
                    </div>
                    <div className="mt-3 whitespace-pre-wrap break-words border-t border-slate-200/70 pt-3 text-xs leading-6 text-slate-700">
                      {message.body || "내용 없음"}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          {messages.length === 0 && (
            <p className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-center text-xs text-slate-500">
              대화 내용이 없습니다.
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-4 rounded-xl border border-brand-teal/15 bg-white p-4"
          >
            <div className="flex items-center gap-2">
              <Reply className="h-4 w-4 text-brand-cyan" />
              <h4 className="text-xs font-bold text-brand-deep">답장 작성</h4>
            </div>
            <textarea
              required
              rows={5}
              value={body}
              onChange={(event) => {
                setBody(event.target.value);
                setReplyError("");
                setReplyRecipientCount(null);
              }}
              disabled={isSending}
              placeholder={
                html
                  ? "HTML 답장 내용을 입력하세요."
                  : "답장 내용을 입력하세요."
              }
              className="mt-3 w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-xs leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15 disabled:opacity-60"
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-mini text-brand-teal/70">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={replyAll}
                    onChange={(event) => setReplyAll(event.target.checked)}
                    disabled={isSending}
                    className="h-3.5 w-3.5 accent-brand-cyan"
                  />
                  전체 답장
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={html}
                    onChange={(event) => setHtml(event.target.checked)}
                    disabled={isSending}
                    className="h-3.5 w-3.5 accent-brand-cyan"
                  />
                  HTML로 전송
                </label>
              </div>
              <button
                type="submit"
                disabled={isSending || !body.trim()}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-teal disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSending ? (
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                {isSending ? "전송 중..." : "답장 보내기"}
              </button>
            </div>

            {replyError && (
              <p
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {replyError}
              </p>
            )}
            {replyRecipientCount !== null && (
              <p
                role="status"
                className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                {replyRecipientCount > 1
                  ? `${replyRecipientCount}명에게 답장을 보냈습니다.`
                  : "답장을 보냈습니다."}
              </p>
            )}
          </form>
        </>
      )}
    </div>
  );
}
