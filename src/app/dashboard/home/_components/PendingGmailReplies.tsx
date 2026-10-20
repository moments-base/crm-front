import Link from "next/link";
import { ChevronRight, MailWarning } from "lucide-react";
import type { GmailPendingReplyResponse } from "@/types/mail";
import { getCustomerAvatarClass } from "../../_lib/customerPresentation";

type PendingGmailRepliesProps = {
  replies: GmailPendingReplyResponse[];
  isLoading: boolean;
  hasError: boolean;
};

const receivedAtFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function getSenderLabel(senderEmail: string) {
  return senderEmail.split("@", 1)[0]?.trim() || "보낸 사람 없음";
}

function formatReceivedAt(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : receivedAtFormatter.format(date);
}

export default function PendingGmailReplies({
  replies,
  isLoading,
  hasError,
}: PendingGmailRepliesProps) {
  return (
    <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold text-brand-deep">
            <MailWarning className="h-4 w-4 text-brand-cyan" />
            답장이 필요한 메일
          </h2>
          <p className="mt-1 text-[11px] text-brand-teal/60">
            최근 도착한 Gmail 답장을 확인해 보세요.
          </p>
        </div>
        <Link
          href="/dashboard/customer/mail?view=individual"
          className="shrink-0 text-[11px] font-semibold text-brand-teal hover:text-brand-deep"
        >
          전체 보기
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-2" aria-label="답장이 필요한 Gmail을 불러오는 중">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-14 animate-pulse rounded-xl bg-brand-teal/5" />
          ))}
        </div>
      ) : hasError ? (
        <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
          <MailWarning className="mx-auto h-5 w-5 text-brand-teal/40" />
          <p className="mt-2 text-xs font-semibold text-brand-teal/65">
            답장이 필요한 메일을 불러오지 못했어요.
          </p>
          <p className="mt-1 text-[11px] text-brand-teal/50">Gmail 연결 상태를 확인해 주세요.</p>
        </div>
      ) : replies.length ? (
        <ul className="space-y-1">
          {replies.map((reply) => {
            const senderLabel = getSenderLabel(reply.senderEmail);

            return (
              <li key={reply.messageId}>
                <Link
                  href={`/dashboard/customer/mail?view=individual&messageId=${encodeURIComponent(reply.threadRootMessageId)}`}
                  className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-brand-cyan/5"
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-extrabold ${getCustomerAvatarClass(senderLabel)}`}>
                    {senderLabel.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-brand-deep">
                      {senderLabel}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-brand-teal/60">
                      {reply.senderEmail}
                    </span>
                    <span className="mt-1 flex min-w-0 items-center gap-1.5 text-[10px] text-brand-teal/50">
                      <span className="truncate">{reply.subject || "제목 없음"}</span>
                      <span aria-hidden="true">·</span>
                      <time className="shrink-0" dateTime={reply.receivedAt}>
                        {formatReceivedAt(reply.receivedAt)}
                      </time>
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-brand-teal/30 group-hover:text-brand-deep" />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
          <MailWarning className="mx-auto h-5 w-5 text-brand-teal/40" />
          <p className="mt-2 text-xs font-semibold text-brand-teal/65">
            지금은 답장이 필요한 메일이 없어요.
          </p>
          <p className="mt-1 text-[11px] text-brand-teal/50">새 답장이 도착하면 여기에 표시됩니다.</p>
        </div>
      )}
    </section>
  );
}
