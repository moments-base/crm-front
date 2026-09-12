import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";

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
    new CustomEvent("auth:token-changed", { detail: cleanToken })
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

export interface ApiCallerConfig {
  baseURL?: string;
  timeout?: number;
  withCredentials?: boolean;
}

export type UrlParamObject = { url: string } & Record<string, unknown>;
export type MutationParamObject<D = unknown> = { url: string; data?: D } & Record<string, unknown>;

export interface ApiCaller {
  axios: AxiosInstance;
  get<T = unknown>(
    urlOrConfig: string | UrlParamObject,
    config?: AxiosRequestConfig
  ): Promise<T>;
  post<T = unknown, D = unknown>(
    urlOrConfig: string | MutationParamObject<D>,
    dataOrConfig?: D | { data: D },
    extraConfig?: AxiosRequestConfig
  ): Promise<T>;
  put<T = unknown, D = unknown>(
    urlOrConfig: string | MutationParamObject<D>,
    dataOrConfig?: D | { data: D },
    extraConfig?: AxiosRequestConfig
  ): Promise<T>;
  patch<T = unknown, D = unknown>(
    urlOrConfig: string | MutationParamObject<D>,
    dataOrConfig?: D | { data: D },
    extraConfig?: AxiosRequestConfig
  ): Promise<T>;
  delete<T = unknown>(
    urlOrConfig: string | UrlParamObject,
    config?: AxiosRequestConfig
  ): Promise<T>;
}

/**
 * GET, DELETE 호출 시 인자 정규화 ({ url } 객체 또는 string url 모두 지원)
 */
function parseGetArgs(
  urlOrConfig: string | UrlParamObject,
  config?: AxiosRequestConfig
): { url: string; config: AxiosRequestConfig } {
  if (typeof urlOrConfig === "string") {
    return { url: urlOrConfig, config: config || {} };
  }
  const { url = "", ...rest } = urlOrConfig || {};
  return { url, config: { ...rest, ...config } };
}

/**
 * POST, PUT, PATCH 호출 시 인자 정규화 ({ url }, { data } 객체 또는 (url, data) 모두 지원)
 */
function parseMutationArgs<D = unknown>(
  urlOrConfig: string | MutationParamObject<D>,
  dataOrConfig?: D | { data: D },
  extraConfig?: AxiosRequestConfig
): { url: string; data: unknown; config: AxiosRequestConfig } {
  let url = "";
  let data: unknown = undefined;
  let config: AxiosRequestConfig = extraConfig || {};

  if (typeof urlOrConfig === "string") {
    url = urlOrConfig;
    if (dataOrConfig !== undefined) {
      if (
        dataOrConfig &&
        typeof dataOrConfig === "object" &&
        "data" in dataOrConfig &&
        Object.keys(dataOrConfig).length === 1
      ) {
        data = (dataOrConfig as { data: D }).data;
      } else {
        data = dataOrConfig;
      }
    }
  } else {
    url = urlOrConfig.url || "";
    if (dataOrConfig !== undefined) {
      if (
        dataOrConfig &&
        typeof dataOrConfig === "object" &&
        "data" in dataOrConfig &&
        Object.keys(dataOrConfig).length === 1
      ) {
        data = (dataOrConfig as { data: D }).data;
      } else {
        data = dataOrConfig;
      }
    } else if ("data" in urlOrConfig) {
      data = urlOrConfig.data;
    }
    const { url: _unusedUrl, data: _unusedData, ...rest } = urlOrConfig;
    void _unusedUrl;
    void _unusedData;
    config = { ...rest, ...config };
  }

  return { url, data, config };
}

/**
 * API 호출 factory 생성기
 * - 매 호출 시 JWT Authorization 헤더 자동 첨부
 * - 응답의 Authorization 헤더 감지 시 토큰 자동 갱신
 * - 403 에러 발생 시 POST /api/auth/refresh를 1회 호출하여 토큰 재발급 및 원본 요청 재시도
 */
export function createApiCaller(options?: ApiCallerConfig): ApiCaller {
  const baseURL =
    options?.baseURL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:8080";

  const instance: AxiosInstance = axios.create({
    baseURL,
    timeout: options?.timeout ?? 15000,
    withCredentials: options?.withCredentials ?? true,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // 1. 요청 인터셉터: 매 호출 시 백엔드에 JWT 첨부
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getAuthToken();
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );

  // 토큰 재발급 진행 중 동시 요청 큐 관리
  let isRefreshing = false;
  let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
  }> = [];

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else if (token) {
        prom.resolve(token);
      }
    });
    failedQueue = [];
  };

  // 2. 응답 인터셉터: Authorization 헤더 수신 시 자동 저장 및 403 시 1회 refresh 호출
  instance.interceptors.response.use(
    (response) => {
      // 로그인 성공 시 혹은 요청 응답 헤더에 Authorization 토큰이 있을 경우 갱신
      const authHeader =
        (response.headers?.["authorization"] ||
          response.headers?.["Authorization"]) as string | undefined;
      if (authHeader) {
        const token = authHeader.replace(/^Bearer\s+/i, "").trim();
        if (token) {
          setAuthToken(token);
        }
      }
      return response;
    },
    async (error: AxiosError) => {
      const originalRequest = error.config as
        | (InternalAxiosRequestConfig & { _retry?: boolean })
        | undefined;
      const status = error.response?.status;

      // 403 Forbidden 발생 시 1회만 refreshToken 재발급 시도
      if (status === 403 && originalRequest && !originalRequest._retry) {
        // 토큰 재발급 요청 자체가 실패한 경우 무한 루프 방지 및 세션 정리
        if (originalRequest.url?.includes("/api/auth/refresh")) {
          removeAuthToken();
          return Promise.reject(error);
        }

        // 이미 재발급 진행 중인 경우 대기 큐에 등록
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (newToken: string) => {
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                resolve(instance(originalRequest));
              },
              reject: (err: unknown) => {
                reject(err);
              },
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          // POST /api/auth/refresh 호출
          const refreshRes = await instance.post<Record<string, unknown>>(
            "/api/auth/refresh",
            {},
            {
              headers: { _retry: "true" },
              withCredentials: true,
            }
          );

          // 응답의 Authorization 헤더 또는 바디에서 토큰 추출
          const refreshAuthHeader =
            (refreshRes.headers?.["authorization"] ||
              refreshRes.headers?.["Authorization"]) as string | undefined;

          let newToken = refreshAuthHeader
            ? refreshAuthHeader.replace(/^Bearer\s+/i, "").trim()
            : "";

          if (!newToken && refreshRes.data) {
            const data = (refreshRes.data.data as Record<string, unknown>) || refreshRes.data;
            newToken =
              (data?.accessToken as string) ||
              (data?.token as string) ||
              (data?.jwt as string) ||
              "";
          }

          if (newToken) {
            setAuthToken(newToken);
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            processQueue(null, newToken);
            return instance(originalRequest);
          } else {
            processQueue(
              new Error("토큰 재발급 응답에 새 토큰이 존재하지 않습니다."),
              null
            );
            removeAuthToken();
            return Promise.reject(error);
          }
        } catch (refreshErr) {
          processQueue(refreshErr, null);
          removeAuthToken();
          return Promise.reject(refreshErr);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );

  return {
    axios: instance,

    async get<T = unknown>(
      urlOrConfig: string | UrlParamObject,
      config?: AxiosRequestConfig
    ): Promise<T> {
      const parsed = parseGetArgs(urlOrConfig, config);
      const res = await instance.get<T>(parsed.url, parsed.config);
      return res.data;
    },

    async post<T = unknown, D = unknown>(
      urlOrConfig: string | MutationParamObject<D>,
      dataOrConfig?: D | { data: D },
      extraConfig?: AxiosRequestConfig
    ): Promise<T> {
      const parsed = parseMutationArgs<D>(urlOrConfig, dataOrConfig, extraConfig);
      const res = await instance.post<T>(parsed.url, parsed.data, parsed.config);
      return res.data;
    },

    async put<T = unknown, D = unknown>(
      urlOrConfig: string | MutationParamObject<D>,
      dataOrConfig?: D | { data: D },
      extraConfig?: AxiosRequestConfig
    ): Promise<T> {
      const parsed = parseMutationArgs<D>(urlOrConfig, dataOrConfig, extraConfig);
      const res = await instance.put<T>(parsed.url, parsed.data, parsed.config);
      return res.data;
    },

    async patch<T = unknown, D = unknown>(
      urlOrConfig: string | MutationParamObject<D>,
      dataOrConfig?: D | { data: D },
      extraConfig?: AxiosRequestConfig
    ): Promise<T> {
      const parsed = parseMutationArgs<D>(urlOrConfig, dataOrConfig, extraConfig);
      const res = await instance.patch<T>(parsed.url, parsed.data, parsed.config);
      return res.data;
    },

    async delete<T = unknown>(
      urlOrConfig: string | UrlParamObject,
      config?: AxiosRequestConfig
    ): Promise<T> {
      const parsed = parseGetArgs(urlOrConfig, config);
      const res = await instance.delete<T>(parsed.url, parsed.config);
      return res.data;
    },
  };
}

export const apiCaller = createApiCaller();
export default apiCaller;
