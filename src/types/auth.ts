export interface AuthUser {
  id?: string;
  name: string;
  email?: string;
  picture?: string;
  role?: "ROLE_MEMBER" | "ROLE_ADMIN";
}

export interface GoogleAuthPayload {
  code: string;
  redirectUri: string;
}

export interface UserUpdateRequest {
  name: string;
  picture?: string;
}

export interface UserResponse {
  id?: string;
  email?: string;
  name?: string;
  picture?: string;
  provider?: string;
  role?: "ROLE_MEMBER" | "ROLE_ADMIN";
  createdAt?: string;
}

export interface AuthResponse {
  accessToken?: string;
  token?: string; // 백엔드 응답 필드명 변형 대비
  tokenType?: string;
  refreshToken?: string;
  user?: AuthUser;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
