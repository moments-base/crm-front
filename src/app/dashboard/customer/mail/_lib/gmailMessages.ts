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

export function sendGmailMessage(teamId: string, request: GmailSendRequest) {
  return apiCaller.post<GmailSendResponse, GmailSendRequest>(
    `${GMAIL_MESSAGES_ENDPOINT}/send`,
    request,
    { params: { teamId } },
  );
}

export function getSentGmailMessages(teamId: string) {
  return apiCaller.get<GmailMessageListResponse[]>(GMAIL_MESSAGES_ENDPOINT, {
    params: { teamId },
  });
}

export function getGmailConversation(teamId: string, messageId: string) {
  return apiCaller.get<GmailConversationResponse>(
    `${GMAIL_MESSAGES_ENDPOINT}/${encodeURIComponent(messageId)}/conversation`,
    { params: { teamId } },
  );
}

export function sendGmailReply(
  teamId: string,
  messageId: string,
  request: GmailReplySendRequest,
) {
  return apiCaller.post<GmailReplySendResponse, GmailReplySendRequest>(
    `${GMAIL_MESSAGES_ENDPOINT}/${encodeURIComponent(messageId)}/replies`,
    request,
    { params: { teamId } },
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
