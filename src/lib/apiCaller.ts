import type {
  AxiosError,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import { apiInstance, refreshInstance } from "./apiProvider";
import { removeAuthToken, setAuthToken } from "./authToken";

interface ApiCaller {
  get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T>;
  post<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T>;
  put<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T>;
  patch<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T>;
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;
}

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

interface QueuedRequest {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: QueuedRequest[] = [];

function processQueue(error: unknown, token?: string): void {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error);
    } else if (token) {
      request.resolve(token);
    }
  });

  failedQueue = [];
}

apiInstance.interceptors.response.use(
  (response) => {
    const authHeader = response.headers.authorization as string | undefined;

    if (authHeader) {
      setAuthToken(authHeader);
    }

    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = (error.config ?? error.response?.config) as
      | RetryableRequest
      | undefined;
    const status = error.response?.status ?? error.status;

    if (status === 403) {
      removeAuthToken();
      return Promise.reject(error);
    }

    if (status !== 401 || !originalRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    if (originalRequest.url?.includes("/api/auth/refresh")) {
      removeAuthToken();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(apiInstance(originalRequest));
          },
          reject,
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshResponse = await refreshInstance.post<Record<string, unknown>>(
        "/api/auth/refresh",
        {}
      );
      const responseData =
        (refreshResponse.data.data as Record<string, unknown>) ||
        refreshResponse.data;
      const rawToken =
        (refreshResponse.headers.authorization as string | undefined) ||
        (responseData.accessToken as string) ||
        (responseData.token as string) ||
        (responseData.jwt as string) ||
        "";
      const newToken = rawToken.replace(/^Bearer\s+/i, "").trim();

      if (!newToken) {
        const tokenError = new Error(
          "토큰 재발급 응답에 새 토큰이 존재하지 않습니다."
        );
        processQueue(tokenError);
        removeAuthToken();
        return Promise.reject(tokenError);
      }

      setAuthToken(newToken);
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      processQueue(null, newToken);

      return apiInstance(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError);
      removeAuthToken();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export const apiCaller: ApiCaller = {
  async get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiInstance.get<T>(url, config);
    return response.data;
  },

  async post<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiInstance.post<T>(url, data, config);
    return response.data;
  },

  async put<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiInstance.put<T>(url, data, config);
    return response.data;
  },

  async patch<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiInstance.patch<T>(url, data, config);
    return response.data;
  },

  async delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await apiInstance.delete<T>(url, config);
    return response.data;
  },
};

export default apiCaller;
