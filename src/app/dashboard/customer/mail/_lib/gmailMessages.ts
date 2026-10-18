import axios from "axios";
import apiCaller from "@/lib/apiCaller";
import type {
  GmailConversationResponse,
  GmailMessageListResponse,
  GmailReplySendRequest,
  GmailReplySendResponse,
  GmailSendRequest,
  GmailSendResponse,
} from "@/types/mail";

const GMAIL_MESSAGES_ENDPOINT = "/api/mail/google/messages";

export function sendGmailMessage(request: GmailSendRequest) {
  return apiCaller.post<GmailSendResponse, GmailSendRequest>(
    `${GMAIL_MESSAGES_ENDPOINT}/send`,
    request,
  );
}

export function getSentGmailMessages() {
  return apiCaller.get<GmailMessageListResponse[]>(GMAIL_MESSAGES_ENDPOINT);
}

export function getGmailConversation(messageId: string) {
  return apiCaller.get<GmailConversationResponse>(
    `${GMAIL_MESSAGES_ENDPOINT}/${encodeURIComponent(messageId)}/conversation`,
  );
}

export function sendGmailReply(
  messageId: string,
  request: GmailReplySendRequest,
) {
  return apiCaller.post<GmailReplySendResponse, GmailReplySendRequest>(
    `${GMAIL_MESSAGES_ENDPOINT}/${encodeURIComponent(messageId)}/replies`,
    request,
  );
}

export function getGmailMessageErrorMessage(
  error: unknown,
  fallback = "메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.",
) {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    if (typeof responseData === "string" && responseData.trim()) {
      return responseData;
    }

    if (responseData && typeof responseData === "object") {
      const message = (responseData as { message?: unknown }).message;
      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }
  }

  return error instanceof Error && error.message
    ? error.message
    : fallback;
}
