export interface ContactKeyResponse {
  id: string;
  name: string;
  key: string;
  createdAt: string;
}

export interface ContactKeyCreateRequest {
  name: string;
}

export interface ContactKeyCreateResponse {
  id: string;
  name: string;
  key: string;
  createdAt: string;
}
