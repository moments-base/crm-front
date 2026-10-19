export interface GmailAuthorizationUrlResponse {
  authorizationUrl: string;
  stateExpiresAt: string;
}

export interface GmailConnectionResponse {
  connected: boolean;
  teamId?: string | null;
  teamMemberId?: string | null;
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

export interface GmailSendResponse {
  googleMessageId: string;
  threadId: string;
  labelIds: string[];
  messageId: string;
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
  hasReply: boolean;
}

export type GmailMessageDirection = "INCOMING" | "OUTGOING";

export interface GmailConversationMessage {
  id: string;
  threadRootMessageId: string;
  replyOrder: number | null;
  googleMessageId: string;
  direction: GmailMessageDirection;
  from: string;
  to: string[];
  cc: string[];
  subject: string;
  sentAt: string;
  body: string;
  html: boolean;
}

export interface GmailConversationResponse {
  messageId: string;
  threadId: string;
  messages: GmailConversationMessage[];
}

export interface GmailReplySendRequest {
  body: string;
  html: boolean;
  replyAll: boolean;
}

export interface GmailReplySendResponse {
  messageId: string;
  googleMessageId: string;
  threadId: string;
  labelIds: string[];
}
