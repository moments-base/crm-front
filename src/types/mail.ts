export interface GmailAuthorizationUrlResponse {
  authorizationUrl: string;
  stateExpiresAt: string;
}

export interface GmailConnectionResponse {
  connected: boolean;
  email: string | null;
  connectedAt: string | null;
}

export interface GmailOAuthCodeRequest {
  code: string;
  state: string;
}

export interface GmailSendRequest {
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
  html: boolean;
}

export interface GmailMessageListResponse {
  messageId: string;
  googleMessageId: string;
  threadId: string;
  senderEmail: string;
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
  html: boolean;
  sentAt: string;
  opened: boolean;
  openedAt: string[];
  openCount: number;
}
