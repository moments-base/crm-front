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

export interface GmailSendTo {
  name?: string;
  to: string;
}

export interface GmailSendRequest {
  to: GmailSendTo[];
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
  hasReply: boolean;
}

export interface GmailBulkMessageListItem {
  bulkMessageId: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface GmailBulkMessageDetail extends GmailBulkMessageListItem {
  messages: GmailMessageListResponse[];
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
  recipientEmail: string;
  googleMessageId: string;
  threadId: string;
  labelIds: string[];
}

export interface GmailManageSummaryResponse {
  totalSentCount: number;
  openedCount: number;
  repliedCount: number;
}

export interface GmailPendingReplyResponse {
  messageId: string;
  threadRootMessageId: string;
  customerId?: string | null;
  customerName?: string | null;
  customerAffiliation?: string | null;
  googleMessageId: string;
  threadId: string;
  senderEmail: string;
  to: string[];
  cc: string[];
  subject: string;
  body: string;
  html: boolean;
  receivedAt: string;
}

export interface ManageHomeResponse {
  timezone: string;
  periodStart: string;
  pendingReplyCount: number;
  newReplyThreadCount: number;
  newLeadCount: number;
  pendingReplies: GmailPendingReplyResponse[];
}

export interface WeeklyPerformanceItem {
  weekStart: string;
  weekEnd: string;
  totalSentCount: number;
  openedCount: number;
  repliedCount: number;
  openRate: number;
  replyRate: number;
}

export interface ManageWeeklyPerformanceResponse {
  timezone: string;
  cohortType: string;
  from: string;
  to: string;
  weeks: WeeklyPerformanceItem[];
}

export interface GmailBulkPerformanceResponse {
  rank: number;
  bulkMessageId: string;
  title: string;
  description: string;
  totalSentCount: number;
  openedCount: number;
  repliedCount: number;
  openRate: number;
  replyRate: number;
  performanceScore: number;
}
