"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import type {
  AuthUser,
  AuthResponse,
  GoogleAuthPayload,
  UserResponse,
  UserUpdateRequest,
} from "@/types/auth";
import {
  getGoogleOAuthUrl,
  getGoogleRedirectUri,
  validateOAuthState,
} from "@/lib/auth";
import { apiCaller } from "@/lib/apiCaller";
import { getAuthToken, removeAuthToken, setAuthToken } from "@/lib/authToken";

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithGoogle: () => void;
  handleGoogleCallback: (
    code: string,
    state?: string | null,
  ) => Promise<AuthResponse>;
  logout: () => void;
  setUser: (user: AuthUser | null) => void;
  updateProfile: (data: UserUpdateRequest) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_USER = "auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 저장된 사용자 정보 대신 서버에서 현재 세션을 확인합니다.
  useEffect(() => {
    let active = true;
    async function restoreSession() {
      if (!getAuthToken()) {
        if (active) setIsLoading(false);
        return;
      }
      try {
        const response = await apiCaller.get<UserResponse>("/api/auth/me");
        if (!active) return;
        const currentUser = { ...response, name: response.name || "사용자" };
        setUser(currentUser);
        setToken(getAuthToken());
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser));
      } catch {
        if (active) {
          setUser(null);
          setToken(null);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void restoreSession();
    return () => { active = false; };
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
      if (!validateOAuthState(state ?? null)) {
        setIsLoading(false);
        throw new Error("CSRF 토큰 불일치: 유효하지 않은 인증 요청입니다.");
      }

      try {
        const redirectUri = getGoogleRedirectUri();
        const endpoint =
          process.env.NEXT_PUBLIC_AUTH_API_ENDPOINT || "/api/auth/google";

        const userResponse = await apiCaller.post<
          UserResponse,
          GoogleAuthPayload
        >(endpoint, { code, redirectUri });

        const authToken = getAuthToken() || "";
        const authUser: AuthUser = {
          id: userResponse.id,
          name: userResponse.name || "사용자",
          email: userResponse.email,
          picture: userResponse.picture,
          role: userResponse.role,
        };

        if (!authToken) throw new Error("로그인 응답에서 인증 토큰을 확인할 수 없습니다.");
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
    [],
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

  const updateProfile = useCallback(async (data: UserUpdateRequest) => {
    const response = await apiCaller.put<UserResponse, UserUpdateRequest>("/api/auth/me", data);
    const currentUser = { ...response, name: response.name || "사용자" };
    setUser(currentUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser));
  }, []);

  const deleteAccount = useCallback(async () => {
    await apiCaller.delete("/api/auth/me");
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY_USER);
    sessionStorage.removeItem("google_oauth_state");
    removeAuthToken();
    router.replace("/login");
  }, [router]);

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isLoading,
    loginWithGoogle,
    handleGoogleCallback,
    logout,
    setUser,
    updateProfile,
    deleteAccount,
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
