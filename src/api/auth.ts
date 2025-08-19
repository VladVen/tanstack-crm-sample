import apiClient from './apiClient';
import {
  type SignInRequest,
  type SignInResponse,
  type ForgotPasswordRequest,
} from './types';

const authService = {
  signin: async (credentials: SignInRequest): Promise<SignInResponse> => {
    const response = await apiClient.post<SignInResponse>(
      '/auth/login',
      credentials,
    );
    return response.data;
  },
  refreshToken: async (): Promise<SignInResponse> => {
    const response = await apiClient.post<SignInResponse>(
      '/auth/refresh_token',
    );
    return response.data;
  },
  forgotPassword: async (data: ForgotPasswordRequest): Promise<void> => {
    await apiClient.post('/password/forgot', data);
  },
  logout: async (): Promise<void> => {
    // API doesn't support logout
    // await apiClient.post('/auth/logout');
    return;
  },
};

export default authService;
