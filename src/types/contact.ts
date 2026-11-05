export type ContactData = Record<string, unknown>;

export interface ContactCreateRequest {
  source: string;
  content: string;
  externalId?: string;
  customer?: ContactData;
  metadata?: ContactData;
  rawData?: ContactData;
}

export type ContactUpdateRequest = ContactCreateRequest;

export interface ContactResponse extends ContactCreateRequest {
  id: string;
  memberId: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactInquiryType =
  | "SERVICE_USE"
  | "ACCOUNT"
  | "BILLING"
  | "PARTNERSHIP"
  | "OTHER";

export interface WebsiteContactRequest {
  name: string;
  email: string;
  type: ContactInquiryType;
  content: string;
}
