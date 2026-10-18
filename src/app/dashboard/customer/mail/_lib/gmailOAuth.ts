import axios from "axios";
import apiCaller from "@/lib/apiCaller";
import type {
  GmailAuthorizationUrlResponse,
  GmailConnectionResponse,
  GmailOAuthCodeRequest,
} from "@/types/mail";

const GMAIL_OAUTH_ENDPOINT = "/api/mail/google/oauth";

export function getGmailAuthorizationUrl() {
  return apiCaller.get<GmailAuthorizationUrlResponse>(
    `${GMAIL_OAUTH_ENDPOINT}/authorization-url`,
  );
}

export function connectGmail(request: GmailOAuthCodeRequest) {
  return apiCaller.post<GmailConnectionResponse, GmailOAuthCodeRequest>(
    `${GMAIL_OAUTH_ENDPOINT}/connect`,
    request,
  );
}

export function getGmailConnection() {
  return apiCaller.get<GmailConnectionResponse>(
    `${GMAIL_OAUTH_ENDPOINT}/connection`,
  );
}

export function disconnectGmail() {
  return apiCaller.delete<void>(`${GMAIL_OAUTH_ENDPOINT}/connection`);
}

export function getGmailOAuthErrorMessage(error: unknown, fallback: string) {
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

  return error instanceof Error && error.message ? error.message : fallback;
}
