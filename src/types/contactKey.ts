export interface ContactKeyResponse {
  id: string;
  name: string;
  until?: string | null;
  expired: boolean;
  createdAt: string;
}

export interface ContactKeyCreateRequest {
  name: string;
  until?: string | null;
}

export interface ContactKeyCreateResponse {
  id: string;
  name: string;
  key: string;
  until?: string | null;
  createdAt: string;
}
