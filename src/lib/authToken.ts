export const STORAGE_KEY_TOKEN = "auth_token";

/**
 * 로컬 스토리지 토큰 조회
 */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEY_TOKEN);
}

/**
 * 로컬 스토리지 토큰 저장 및 동기화 이벤트 발송
 */
export function setAuthToken(token: string): void {
  if (typeof window === "undefined" || !token) return;
  const cleanToken = token.replace(/^Bearer\s+/i, "").trim();
  localStorage.setItem(STORAGE_KEY_TOKEN, cleanToken);
  window.dispatchEvent(
    new CustomEvent("auth:token-changed", { detail: cleanToken }),
  );
}

/**
 * 로컬 스토리지 토큰 삭제 및 로그아웃 이벤트 발송
 */
export function removeAuthToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY_TOKEN);
  window.dispatchEvent(new CustomEvent("auth:logout"));
}
