"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import IndividualGmailMessageList from "./_components/IndividualGmailMessageList";
import { useMailContent } from "../_components/MailLayoutContent";

export default function IndividualMailPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { messageListVersion } = useMailContent();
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
    <IndividualGmailMessageList
      refreshKey={messageListVersion}
      expandedMessageId={messageId}
      onToggleMessage={toggleMessage}
    />
  );
}
