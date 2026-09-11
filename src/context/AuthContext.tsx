"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AuthUser, AuthResponse } from "@/types/auth";
import { getGoogleOAuthUrl, validateOAuthState } from "@/lib/auth";
import { sendGoogleAuthCodeToBackend, logoutBackendApi } from "@/lib/authApi";

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithGoogle: () => void;
  handleGoogleCallback: (code: string, state?: string | null) => Promise<AuthResponse>;
  logout: () => void;
  setUser: (user: AuthUser | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_TOKEN = "auth_token";
const STORAGE_KEY_USER = "auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 1. 초기 마운트 시 로컬 스토리지에서 인증 정보 복원
  useEffect(() => {
    queueMicrotask(() => {
      try {
        if (typeof window !== "undefined") {
          const storedToken = localStorage.getItem(STORAGE_KEY_TOKEN);
          const storedUser = localStorage.getItem(STORAGE_KEY_USER);

          if (storedToken) {
            setToken(storedToken);
          }
          if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch {
              localStorage.removeItem(STORAGE_KEY_USER);
            }
          }
        }
      } catch (err) {
        console.error("[AuthContext] 로컬 세션 복원 실패:", err);
      } finally {
        setIsLoading(false);
      }
    });
  }, []);

  // 2. 구글 로그인 시작 (Google OAuth 인증 페이지로 이동)
  const loginWithGoogle = useCallback(() => {
    const oauthUrl = getGoogleOAuthUrl();
    window.location.href = oauthUrl;
  }, []);

  // 3. 구글 콜백 처리: 구글 인가 코드(code)를 백엔드로 전달하여 세션 생성
  const handleGoogleCallback = useCallback(
    async (code: string, state?: string | null): Promise<AuthResponse> => {
      setIsLoading(true);

      // CSRF 상태 검증 (보안 검사)
      if (state && !validateOAuthState(state)) {
        setIsLoading(false);
        throw new Error("CSRF 토큰 불일치: 유효하지 않은 인증 요청입니다.");
      }

      try {
        // 백엔드 API 호출: code -> 토큰 & 유저 프로필 교환
        const authData = await sendGoogleAuthCodeToBackend(code);

        const authToken = authData.accessToken || authData.token || "";
        const authUser = authData.user || {
          email: "",
          name: "사용자",
        };

        if (authToken) {
          setToken(authToken);
          localStorage.setItem(STORAGE_KEY_TOKEN, authToken);
        }

        if (authUser) {
          setUser(authUser);
          localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(authUser));
        }

        return authData;
      } catch (error) {
        console.error("[AuthContext] 구글 인증 처리 실패:", error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 4. 로그아웃 처리
  const logout = useCallback(async () => {
    try {
      await logoutBackendApi();
    } catch {
      // ignore
    } finally {
      setUser(null);
      setToken(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEY_TOKEN);
        localStorage.removeItem(STORAGE_KEY_USER);
        sessionStorage.removeItem("google_oauth_state");
      }
      router.push("/login");
    }
  }, [router]);

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: Boolean(token || user),
    isLoading,
    loginWithGoogle,
    handleGoogleCallback,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
