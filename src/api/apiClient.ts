import axios from 'axios';

import { router } from '@/main';
import { useUserStore } from '@/store';
import { handleNetworkError } from '@/lib/utils';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// === REFRESH QUEUE LOGIC ===
let isRefreshing = false;
let subscribers: ((token: string) => void)[] = [];

const onRefreshed = (token: string) => {
  subscribers.forEach(callback => callback(token));
  subscribers = [];
};

const addSubscriber = (callback: (token: string) => void) => {
  subscribers.push(callback);
};

// === REQUEST INTERCEPTOR ===
apiClient.interceptors.request.use(
  config => {
    const token = useUserStore.getState().token;

    if (
      token &&
      !config.url?.startsWith('/confirmation-token') &&
      !config.url?.startsWith('/auth/refresh_token')
    ) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => Promise.reject(error),
);

// === RESPONSE INTERCEPTOR ===
apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    const isUnauthorized =
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== '/auth/login' &&
      !originalRequest.url.startsWith('/confirmation-token') &&
      originalRequest.url !== '/auth/refresh_token';

    if (!isUnauthorized) {
      handleNetworkError(error);
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // If refresh in progress, queue the request
    if (isRefreshing) {
      return new Promise(resolve => {
        addSubscriber((token: string) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          resolve(apiClient(originalRequest));
        });
      });
    }

    // Start refresh
    isRefreshing = true;

    try {
      const { refreshToken: oldRefreshToken } = useUserStore.getState();

      const response = await apiClient.post('/auth/refresh_token', {
        refresh_token: oldRefreshToken,
      });

      const { token, refresh_token, refresh_token_expiration } = response.data;

      useUserStore.getState().setUser({
        token: token,
        refreshToken: refresh_token,
        refreshTokenExpiration: refresh_token_expiration,
      });

      onRefreshed(token);
      isRefreshing = false;

      originalRequest.headers.Authorization = `Bearer ${token}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      isRefreshing = false;
      useUserStore.getState().clearUser();
      router.navigate({ to: '/login' });
      return Promise.reject(refreshError);
    }
  },
);

export default apiClient;
