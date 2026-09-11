"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export type CallbackStatus = "processing" | "success" | "error";

export interface UseGoogleCallbackResult {
  status: CallbackStatus;
  errorMessage: string;
  codeReceived: string;
  backendEndpoint: string;
  handleBypassForDev: () => void;
}

/**
 * Google OAuth 콜백 처리 비즈니스 로직 커스텀 훅
 * - URL 파라미터 파싱 (code, state, error)
 * - 백엔드 API 연동을 통한 인가 코드 교환
 * - 세션 저장 및 대시보드 리다이렉트
 * - 에러 핸들링 및 개발용 우회 세션 제공
 */
export function useGoogleCallback(): UseGoogleCallbackResult {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { handleGoogleCallback, setUser } = useAuth();

  const [status, setStatus] = useState<CallbackStatus>("processing");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [codeReceived, setCodeReceived] = useState<string>("");

  const endpoint =
    process.env.NEXT_PUBLIC_AUTH_API_ENDPOINT || "/api/auth/google";
  const apiBase =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";
  const backendEndpoint = `${apiBase}${endpoint}`;

  useEffect(() => {
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");
    const errorDescription = searchParams.get("error_description");

    // 1. 구글 인증 실패/취소 에러 처리
    if (error) {
      setStatus("error");
      setErrorMessage(
        errorDescription ||
          `Google 인증 에러: ${error} (사용자가 인증을 취소했거나 권한을 승인하지 않았습니다.)`
      );
      return;
    }

    // 2. 인가 코드 누락 처리
    if (!code) {
      setStatus("error");
      setErrorMessage(
        "Google 인증 코드(code)가 수신되지 않았습니다. 올바른 콜백 URL로 접근했는지 확인해주세요."
      );
      return;
    }

    const authCode = code;
    setCodeReceived(authCode);

    let isMounted = true;

    // 3. 백엔드로 code 전송하여 토큰 교환
    async function exchangeCode() {
      try {
        await handleGoogleCallback(authCode, state);

        if (!isMounted) return;
        setStatus("success");

        // 성공 시 1.2초 후 대시보드로 이동
        setTimeout(() => {
          router.push("/dashboard/sales");
        }, 1200);
      } catch (err: unknown) {
        if (!isMounted) return;
        setStatus("error");
        const msg =
          err instanceof Error
            ? err.message
            : "백엔드 서버와 통신 중 문제가 발생했습니다.";
        setErrorMessage(
          msg ||
            "백엔드 서버와 통신 중 문제가 발생했습니다. 백엔드 서버가 실행 중인지 확인해주세요."
        );
      }
    }

    exchangeCode();

    return () => {
      isMounted = false;
    };
  }, [searchParams, handleGoogleCallback, router]);

  // 개발 환경 편의용 바이패스 핸들러
  const handleBypassForDev = useCallback(() => {
    const mockUser = {
      email: "google.user@example.com",
      name: "구글 사용자",
      picture: "",
      role: "MEMBER",
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", "demo_dev_jwt_token_12345");
      localStorage.setItem("auth_user", JSON.stringify(mockUser));
    }
    setUser(mockUser);
    router.push("/dashboard/sales");
  }, [setUser, router]);

  return {
    status,
    errorMessage,
    codeReceived,
    backendEndpoint,
    handleBypassForDev,
  };
}
