import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export const axiosClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 클라이언트 브라우저 환경에서 토큰이 있으면 Authorization 헤더 부착
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    if (process.env.NODE_ENV !== "production") {
      // Helpful development log
      console.debug(`[Axios Request] ${config.method?.toUpperCase()} ${config.url}`, config.data || "");
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError<{ message?: string; error?: string }>) => {
    const status = error.response?.status;
    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message;

    console.warn(`[Axios Response Error] (${status || "NETWORK"}): ${serverMessage}`);

    return Promise.reject(new Error(serverMessage || "네트워크 통신 중 오류가 발생했습니다."));
  }
);

export default axiosClient;
