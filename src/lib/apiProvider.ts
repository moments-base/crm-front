import axios, { type CreateAxiosDefaults } from "axios";
import { getAuthToken } from "./authToken";

const axiosConfig: CreateAxiosDefaults = {
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "/",
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
};

export const apiInstance = axios.create(axiosConfig);

// 갱신 요청에는 만료된 access token과 일반 API 인터셉터를 적용하지 않는다.
export const refreshInstance = axios.create(axiosConfig);

apiInstance.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
