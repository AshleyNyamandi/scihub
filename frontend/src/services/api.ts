import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

const PUBLIC_PATHS = [
  '/',
  '/explore',
  '/contact',
  '/cookie-policy',
  '/privacy-policy',
  '/terms-of-service',
  '/about',
  '/exam-tips',
  '/login',
  '/register',
  '/verify-email',
];

const AUTH_ENDPOINTS = ['/auth/login', '/auth/register', '/auth/refresh-token', "/auth/me"];

let isRefreshing = false;
let refreshSubscribers: Array<(failed: boolean) => void> = [];

const notifySubscribers = (failed: boolean) => {
  refreshSubscribers.forEach((cb) => cb(failed));
  refreshSubscribers = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as (AxiosRequestConfig & { _retry?: boolean }) | undefined;
    const requestUrl = originalRequest?.url || '';
    const isAuthEndpoint = AUTH_ENDPOINTS.some((endpoint) => requestUrl.includes(endpoint));

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshSubscribers.push((failed) => {
            if (failed) {
              reject(error);
            } else {
              resolve(api(originalRequest));
            }
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/auth/refresh-token`,
          {},
          { withCredentials: true }
        );
        notifySubscribers(false);
        return api(originalRequest);
      } catch (refreshError) {
        notifySubscribers(true);
        if (!PUBLIC_PATHS.includes(window.location.pathname)) {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);