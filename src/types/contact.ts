export type ContactInquiryType =
  | "SERVICE_USE"
  | "ACCOUNT"
  | "BILLING"
  | "PARTNERSHIP"
  | "OTHER";

export interface ContactCreateRequest {
  name: string;
  email: string;
  type: ContactInquiryType;
  content: string;
}
