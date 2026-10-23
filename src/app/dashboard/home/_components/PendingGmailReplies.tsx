import Link from "next/link";
import { ArrowUpRight, MailWarning } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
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

function getBodyPreview(body: string, html: boolean) {
  const plain = html
    ? body
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<[^>]+>/g, " ")
    : body;
  return plain.replace(/\s+/g, " ").trim() || "내용 미리보기가 없습니다.";
}

function formatReceivedAt(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : receivedAtFormatter.format(date);
}

export default function PendingGmailReplies({
  replies,
  isLoading,
  hasError,
}: PendingGmailRepliesProps) {
  return (
    <Card className="h-full">
      <div className="flex items-start justify-between gap-4 px-6 pt-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-brand-deep">
              답장 대기
            </h2>
            {!isLoading && !hasError && (
              <Badge variant="secondary">{replies.length}건</Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-brand-teal/60">
            고객이 기다리는 대화를 먼저 확인하세요.
          </p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard/mail/pending">
            전체 보기 <ArrowUpRight />
          </Link>
        </Button>
      </div>

      <CardContent className="pt-4">
        {isLoading ? (
          <div
            className="space-y-2"
            aria-label="답장이 필요한 Gmail을 불러오는 중"
          >
            {[0, 1, 2].map((item) => (
              <Skeleton key={item} className="h-[76px] rounded-xl" />
            ))}
          </div>
        ) : hasError ? (
          <EmptyState
            title="답장이 필요한 메일을 불러오지 못했어요."
            description="Gmail 연결 상태를 확인해 주세요."
          />
        ) : replies.length ? (
          <ul className="divide-y divide-slate-100">
            {replies.slice(0, 4).map((reply) => {
              const senderLabel =
                reply.customerName?.trim() || getSenderLabel(reply.senderEmail);
              const preview = getBodyPreview(reply.body, reply.html);

              return (
                <li key={reply.messageId}>
                  <Link
                    href={`/dashboard/mail/pending?messageId=${encodeURIComponent(reply.threadRootMessageId)}`}
                    className="group -mx-2 grid gap-3 rounded-lg px-2 py-3.5 transition-colors hover:bg-slate-50 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center"
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold ${getCustomerAvatarClass(senderLabel)}`}
                    >
                      {senderLabel.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-xs font-medium text-slate-950">
                          {senderLabel}
                        </span>
                        <time
                          className="ml-auto shrink-0 text-mini text-slate-400 sm:hidden"
                          dateTime={reply.receivedAt}
                        >
                          {formatReceivedAt(reply.receivedAt)}
                        </time>
                      </span>
                      <span className="mt-0.5 block truncate text-mini text-slate-500">
                        {reply.customerAffiliation || reply.senderEmail}
                      </span>
                      <span className="mt-1 block truncate text-mini text-slate-400">
                        <strong className="font-medium text-slate-600">
                          {reply.subject || "제목 없음"}
                        </strong>{" "}
                        · {preview}
                      </span>
                    </span>
                    <span className="hidden min-w-20 text-right sm:block">
                      <time
                        className="block text-mini text-slate-400"
                        dateTime={reply.receivedAt}
                      >
                        {formatReceivedAt(reply.receivedAt)}
                      </time>
                      <span className="mt-2 inline-flex items-center gap-1 text-mini font-medium text-slate-700 opacity-0 transition-opacity group-hover:opacity-100">
                        답장하기 <ArrowUpRight className="size-3" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState
            title="현재 답장할 이메일이 없어요."
            description="새 답장이 도착하면 고객과의 대화가 여기에 표시됩니다."
          />
        )}
      </CardContent>
    </Card>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
      <span className="mx-auto grid size-9 place-items-center rounded-md border border-slate-200 bg-white text-slate-400">
        <MailWarning className="size-4" />
      </span>
      <p className="mt-3 text-xs font-medium text-slate-900">{title}</p>
      <p className="mt-1 text-mini text-slate-500">{description}</p>
    </div>
  );
}
