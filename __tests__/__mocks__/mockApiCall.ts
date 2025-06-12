// apiClient.ts
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

type HttpMethod = 'get' | 'post' | 'put' | 'delete';

interface ApiRequestOptions<T = any> extends AxiosRequestConfig {
  method: HttpMethod;
  url: string;
  data?: T;
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

export const apiCall = async <T = any>({
  method,
  url,
  data,
  params,
  headers,
  ...rest
}: ApiRequestOptions): Promise<AxiosResponse<T>> => {
  try {
    const response = await axios({
      method,
      url,
      data,
      params,
      headers,
      ...rest,
    });
    return response;
  } catch (error: any) {
    throw error.response || error;
  }
};
