import axiosClient from "./axiosClient";
import { AuthResponse, GoogleAuthPayload } from "@/types/auth";
import { getGoogleRedirectUri } from "./auth";

const AUTH_ENDPOINT =
  process.env.NEXT_PUBLIC_AUTH_API_ENDPOINT || "/api/auth/google";

/**
 * 구글 OAuth 인증 코드를 백엔드 서버로 전송하여 토큰 및 사용자 프로필을 교환합니다.
 * @param code 구글 인가 서버로부터 발급받은 authorization code
 * @param redirectUri 인가 시 사용했던 redirect_uri (백엔드 토큰 교환 시 필수인 경우가 많음)
 */
export async function sendGoogleAuthCodeToBackend(
  code: string,
  redirectUri?: string
): Promise<AuthResponse> {
  const uri = redirectUri || getGoogleRedirectUri();

  const payload: GoogleAuthPayload = {
    code,
    redirectUri: uri,
  };

  try {
    const response = await axiosClient.post<Record<string, unknown>>(AUTH_ENDPOINT, payload);
    const data = response.data;

    // 다양한 백엔드 응답 구조(래핑된 형태, 직접 반환 형태 등)에 유연하게 대응
    const responseData = (data?.data as Record<string, unknown>) || data;

    // 응답 헤더의 Authorization: Bearer <token> 또는 바디 필드에서 토큰 추출
    const authHeader = (response.headers?.["authorization"] || response.headers?.["Authorization"]) as string | undefined;
    const headerToken = authHeader ? authHeader.replace(/^Bearer\s+/i, "").trim() : "";

    const token =
      headerToken ||
      (responseData?.accessToken as string) ||
      (responseData?.token as string) ||
      (responseData?.jwt as string) ||
      "";

    const userObj = responseData?.user as Record<string, unknown> | undefined;

    const user = userObj
      ? {
          id: (userObj.id as string) || (userObj.userId as string),
          email: (userObj.email as string) || "",
          name: (userObj.name as string) || (userObj.userName as string) || "사용자",
          picture: (userObj.picture as string) || (userObj.avatarUrl as string),
          role: (userObj.role as string) || "USER",
        }
      : {
          id: (responseData?.userId as string) || (responseData?.id as string),
          email: (responseData?.email as string) || "",
          name: (responseData?.name as string) || (responseData?.userName as string) || "사용자",
          picture: (responseData?.picture as string) || (responseData?.avatarUrl as string),
          role: (responseData?.role as string) || "USER",
        };

    return {
      accessToken: token,
      token: token,
      tokenType: (responseData?.tokenType as string) || "Bearer",
      refreshToken: responseData?.refreshToken as string | undefined,
      user,
    };
  } catch (error: unknown) {
    console.error("[sendGoogleAuthCodeToBackend] 백엔드 인증 요청 실패:", error);
    throw error;
  }
}

/**
 * 로그아웃 API 호출 (백엔드에 세션/토큰 무효화 엔드포인트가 있을 경우 선택적으로 사용)
 */
export async function logoutBackendApi(): Promise<void> {
  try {
    await axiosClient.post("/api/auth/logout");
  } catch {
    // 로그아웃 실패는 클라이언트 상태 정리에 영향을 주지 않도록 무시
  }
}
