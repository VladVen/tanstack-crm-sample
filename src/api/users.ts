import apiClient from './apiClient';
import {
  type PageUserResponse,
  type SearchUsersRequest,
  type UserResponse,
} from './types';

const usersService = {
  getByUuid: async (userUuid: string): Promise<UserResponse> => {
    const response = await apiClient.get<UserResponse>(
      `/company/users/${userUuid}`,
    );
    return response.data;
  },

  getMyProfile: async (): Promise<UserResponse> => {
    const response = await apiClient.get<UserResponse>('/company/user/me');
    return response.data;
  },

  searchUsers: async (
    searchParams: SearchUsersRequest,
  ): Promise<PageUserResponse> => {
    const response = await apiClient.get<PageUserResponse>('/company/users', {
      params: searchParams,
    });
    return response.data;
  },
};

export default usersService;
