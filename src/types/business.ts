export interface TeamProductResponse {
  id: string;
  teamId: string;
  summary: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamProductRequest {
  summary: string;
}
