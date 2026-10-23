"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PendingGmailReplyList from "./_components/PendingGmailReplyList";

export default function PendingMailPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const messageId = searchParams.get("messageId");

  const toggleMessage = (nextMessageId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextMessageId === messageId) params.delete("messageId");
    else params.set("messageId", nextMessageId);
    router.push(params.size ? `${pathname}?${params}` : pathname, {
      scroll: false,
    });
  };

  return (
    <PendingGmailReplyList
      expandedMessageId={messageId}
      onToggleMessage={toggleMessage}
    />
  );
}
