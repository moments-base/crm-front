export interface TeamType {
  id: string;
  name: string;
}

export interface UpdateTeamNameRequest {
  name: string;
}

export interface TeamUsagePassResponse {
  plan: "BASIC";
  usableFrom: string;
  usableUntil: string;
  trial: boolean;
  valid: boolean;
}
