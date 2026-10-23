"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { GmailBulkMessageList } from "./_components/GmailBulkMessageList";
import { useMailContent } from "../_components/MailLayoutContent";

export default function CampaignMailPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { messageListVersion } = useMailContent();
  const bulkMessageId = searchParams.get("bulkMessageId");
  const recipientMessageId = searchParams.get("recipientMessageId");

  const updateUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) =>
      value ? params.set(key, value) : params.delete(key),
    );
    router.push(params.size ? `${pathname}?${params}` : pathname, {
      scroll: false,
    });
  };

  return (
    <GmailBulkMessageList
      refreshKey={messageListVersion}
      expandedBulkMessageId={bulkMessageId}
      onToggleBulkMessage={(id) =>
        updateUrl({
          bulkMessageId: id === bulkMessageId ? null : id,
          recipientMessageId: null,
        })
      }
      expandedRecipientMessageId={recipientMessageId}
      onToggleRecipientMessage={(id) =>
        updateUrl({ recipientMessageId: id === recipientMessageId ? null : id })
      }
    />
  );
}
