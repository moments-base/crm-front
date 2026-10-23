/**
 * Google OAuth 2.0 Helper Utilities
 */

export const GOOGLE_AUTH_ENDPOINT =
  "https://accounts.google.com/o/oauth2/v2/auth";

export function getGoogleClientId(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
}

export function getGoogleRedirectUri(): string {
  if (process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI) {
    return process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/auth/callback/google`;
  }
  return "http://localhost:3000/auth/callback/google";
}

/**
 * CSRF 방지를 위한 무작위 state 문자열 생성 및 sessionStorage 보관
 */
export function generateOAuthState(): string {
  const state =
    Math.random().toString(36).substring(2) + Date.now().toString(36);
  if (typeof window !== "undefined") {
    sessionStorage.setItem("google_oauth_state", state);
  }
  return state;
}

/**
 * 리다이렉트되어 돌아온 state 값과 기존 저장된 state 값 검증
 */
export function validateOAuthState(state: string | null): boolean {
  if (typeof window === "undefined" || !state) return true; // fallback
  const savedState = sessionStorage.getItem("google_oauth_state");
  // 검증 후 일회성으로 정리
  sessionStorage.removeItem("google_oauth_state");
  // savedState가 없으면(직접 진입 또는 새로고침) 통과, 있으면 일치 여부 확인
  return !savedState || savedState === state;
}

/**
 * Google OAuth 2.0 인증 페이지 이동을 위한 URL 생성
 */
export function getGoogleOAuthUrl(customRedirectUri?: string): string {
  const clientId = getGoogleClientId();
  const redirectUri = customRedirectUri || getGoogleRedirectUri();
  const state = generateOAuthState();

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "select_account",
    state: state,
  });

  return `${GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
}
