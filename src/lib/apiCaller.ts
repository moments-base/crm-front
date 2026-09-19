import type {
  AxiosRequestConfig,
} from "axios";
import { apiInstance } from "./apiProvider";

export const apiCaller = {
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
