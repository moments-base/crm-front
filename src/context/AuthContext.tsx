"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AuthUser, AuthResponse } from "@/types/auth";
import { getGoogleOAuthUrl, getGoogleRedirectUri, validateOAuthState } from "@/lib/auth";
import { apiCaller } from "@/lib/apiCaller";
import {
  getAuthToken,
  removeAuthToken,
  setAuthToken,
} from "@/lib/authToken";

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
          const storedToken = getAuthToken();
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

  // 2. apiCaller의 토큰 갱신(401 refresh, 헤더 갱신) 및 403 자동 로그아웃 이벤트 구독
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleTokenChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setToken(customEvent.detail);
      }
    };

    const handleAutoLogout = () => {
      setUser(null);
      setToken(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEY_USER);
      }
      router.push("/login");
    };

    window.addEventListener("auth:token-changed", handleTokenChange);
    window.addEventListener("auth:logout", handleAutoLogout);

    return () => {
      window.removeEventListener("auth:token-changed", handleTokenChange);
      window.removeEventListener("auth:logout", handleAutoLogout);
    };
  }, [router]);

  // 3. 구글 로그인 시작 (Google OAuth 인증 페이지로 이동)
  const loginWithGoogle = useCallback(() => {
    const oauthUrl = getGoogleOAuthUrl();
    window.location.href = oauthUrl;
  }, []);

  // 4. 구글 콜백 처리: 구글 인가 코드(code)를 백엔드로 전달하여 세션 생성
  const handleGoogleCallback = useCallback(
    async (code: string, state?: string | null): Promise<AuthResponse> => {
      setIsLoading(true);

      // CSRF 상태 검증 (보안 검사)
      if (state && !validateOAuthState(state)) {
        setIsLoading(false);
        throw new Error("CSRF 토큰 불일치: 유효하지 않은 인증 요청입니다.");
      }

      try {
        const redirectUri = getGoogleRedirectUri();
        const endpoint = process.env.NEXT_PUBLIC_AUTH_API_ENDPOINT || "/api/auth/google";

        const resData = await apiCaller.post<Record<string, unknown>>(
          endpoint,
          { code, redirectUri }
        );

        const data = (resData?.data as Record<string, unknown>) || resData;
        const authToken =
          getAuthToken() ||
          (data?.accessToken as string) ||
          (data?.token as string) ||
          (data?.jwt as string) ||
          "";

        const userObj = data?.user as Record<string, unknown> | undefined;

        const authUser: AuthUser = userObj
          ? {
              id: (userObj.id as string) || (userObj.userId as string),
              name: (userObj.name as string) || (userObj.userName as string) || "사용자",
              email: (userObj.email as string) || "",
              picture: (userObj.picture as string) || (userObj.avatarUrl as string),
              role: (userObj.role as string) || "USER",
            }
          : {
              id: (data?.userId as string) || (data?.id as string),
              name: (data?.name as string) || (data?.userName as string) || "사용자",
              email: (data?.email as string) || "",
              picture: (data?.picture as string) || (data?.avatarUrl as string),
              role: (data?.role as string) || "USER",
            };

        if (authToken) {
          setToken(authToken);
          setAuthToken(authToken);
        }

        setUser(authUser);
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(authUser));

        return {
          accessToken: authToken,
          token: authToken,
          user: authUser,
        };
      } catch (error) {
        console.error("[AuthContext] 구글 인증 처리 실패:", error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 5. 로그아웃 처리
  const logout = useCallback(async () => {
    try {
      await apiCaller.post("/api/auth/logout");
    } catch {
      // ignore
    } finally {
      setUser(null);
      setToken(null);
      removeAuthToken();
      if (typeof window !== "undefined") {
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
