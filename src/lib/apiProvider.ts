import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  type CreateAxiosDefaults,
} from "axios";
import type { UserResponse } from "@/types/auth";
import { getAuthToken, removeAuthToken, setAuthToken } from "./authToken";

const axiosConfig: CreateAxiosDefaults = {
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "/",
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
};

export const apiInstance = axios.create(axiosConfig);

export const PAYMENT_REQUIRED_EVENT = "payment:required";

let paymentIsRequired = false;

export function isPaymentRequired() {
  return paymentIsRequired;
}

apiInstance.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

apiInstance.interceptors.response.use(
  (response) => {
    const authHeader = response.headers.authorization as string | undefined;

    if (authHeader) {
      setAuthToken(authHeader);
    }

    return response;
  },

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequest | undefined;
    const status = error.response?.status ?? error.status;

    // if (status === 402) {
    //   paymentIsRequired = true;
    //   if (typeof window !== "undefined") {
    //     window.dispatchEvent(new Event(PAYMENT_REQUIRED_EVENT));
    //   }
    //   return Promise.reject(error);
    // }

    if (status === 403) {
      removeAuthToken();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }

    if (status === 401 && originalRequest && !originalRequest._retry) {
      if (originalRequest.url?.includes("/api/auth/refresh")) {
        removeAuthToken();
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        const newToken = await getNewToken();

        if (originalRequest.headers) {
          if (typeof originalRequest.headers.set === "function") {
            originalRequest.headers.set("Authorization", `Bearer ${newToken}`);
          } else {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
        }

        return apiInstance(originalRequest);
      } catch (refreshError) {
        removeAuthToken();
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

let refreshPromise: Promise<string> | null = null;

async function getNewToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshInstance = axios.create(axiosConfig);
      try {
        const refreshResponse = await refreshInstance.post<UserResponse>(
          "/api/auth/refresh",
          {},
        );
        const rawToken = (
          refreshResponse.headers.authorization as string | undefined
        )
          ?.replace(/^Bearer\s+/i, "")
          .trim();

        if (!rawToken) {
          throw new Error("토큰 재발급 응답에 새 토큰이 존재하지 않습니다.");
        }

        setAuthToken(rawToken);
        return rawToken;
      } catch (err) {
        removeAuthToken();
        throw err;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}
