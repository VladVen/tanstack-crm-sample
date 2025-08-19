import { queryOptions } from '@tanstack/react-query';

import api from '@/api';
import { useUserStore } from '@/store';

import { USERS_QUERY_KEYS } from '../constants';

export const getMyProfileQueryOptions = () => {
  const token = useUserStore.getState().token;

  return queryOptions({
    queryKey: [USERS_QUERY_KEYS.USER_MY_PROFILE],
    queryFn: () => api.users.getMyProfile(),
    enabled: !!token,
    networkMode: 'online',
  });
};
