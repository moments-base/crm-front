"use client";

import { createPortal } from "react-dom";
import { Eye, Mail, X } from "lucide-react";
import GmailConversationPanel from "./GmailConversationPanel";

interface GmailMessageDetailPanelProps {
  messageId: string;
  subject: string;
  senderEmail: string;
  recipients: string[];
  cc?: string[];
  bcc?: string[];
  timestamp: string;
  timestampLabel: string;
  openedAt?: string[];
  onClose: () => void;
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

export default function GmailMessageDetailPanel({
  messageId,
  subject,
  senderEmail,
  recipients,
  cc = [],
  bcc = [],
  timestamp,
  timestampLabel,
  openedAt = [],
  onClose,
  onReplySent,
}: GmailMessageDetailPanelProps) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      <button
        type="button"
        aria-label="이메일 상세 닫기"
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="pointer-events-none fixed inset-y-0 right-0 z-50 flex items-stretch">
        <aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-detail-title"
          className="pointer-events-auto flex h-full w-screen shrink-0 animate-slideLeft flex-col border-l border-primary/15 bg-white shadow-2xl sm:w-[560px]"
        >
          <header className="flex items-start justify-between gap-4 border-b border-primary/10 px-5 py-5 sm:px-7 sm:py-6">
            <div className="min-w-0 flex-1">
              <p className="text-mini font-bold tracking-wider text-sub">
                EMAIL CONVERSATION
              </p>
              <h2
                id="email-detail-title"
                className="mt-1 break-words text-base font-bold leading-6 text-primary sm:text-lg"
              >
                {subject || "제목 없음"}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <section className="rounded-2xl border border-brand-cyan/20 bg-brand-cyan/5 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-deep">
                <Mail className="h-4 w-4 text-brand-cyan" />
                이메일 정보
              </div>
              <dl className="mt-4 grid gap-x-5 gap-y-3 text-xs sm:grid-cols-[76px_minmax(0,1fr)]">
                <MessageMeta label="보낸 사람" values={[senderEmail]} />
                <MessageMeta label="받는 사람" values={recipients} />
                {cc.length > 0 && <MessageMeta label="참조" values={cc} />}
                {bcc.length > 0 && (
                  <MessageMeta label="숨은 참조" values={bcc} />
                )}
                <dt className="font-semibold text-brand-teal/60">
                  {timestampLabel}
                </dt>
                <dd className="text-slate-700">{formatDate(timestamp)}</dd>
              </dl>

              {openedAt.length > 0 && (
                <div className="mt-4 border-t border-brand-cyan/15 pt-4">
                  <p className="flex items-center gap-1.5 text-mini font-bold text-brand-teal/60">
                    <Eye className="h-3.5 w-3.5" /> 열람 추정
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {openedAt.map((date, index) => (
                      <span
                        key={`${date}-${index}`}
                        className="rounded-lg bg-white px-2 py-1 text-mini font-semibold text-emerald-700 ring-1 ring-emerald-200"
                      >
                        {formatDate(date)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <GmailConversationPanel
              messageId={messageId}
              onReplySent={onReplySent}
            />
          </div>
        </aside>
      </div>
    </>,
    document.body,
  );
}

function MessageMeta({ label, values }: { label: string; values: string[] }) {
  return (
    <>
      <dt className="font-semibold text-brand-teal/60">{label}</dt>
      <dd className="flex min-w-0 flex-wrap gap-1.5 text-slate-700">
        {values.length > 0 ? (
          values.map((value) => (
            <span
              key={value}
              className="max-w-full break-all rounded-md bg-white px-2 py-1 ring-1 ring-slate-200"
            >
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
