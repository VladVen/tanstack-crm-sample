import { useQuery } from '@tanstack/react-query';

import api, {
  type PageUserResponse,
  type ApiError,
  type SearchUsersRequest,
} from '@/api';
import { USERS_QUERY_KEYS } from '@/queries/constants.ts';

const useGetUsersList = (params: SearchUsersRequest) => {
  const getUserList = useQuery<unknown, ApiError, PageUserResponse>({
    queryKey: [USERS_QUERY_KEYS.USERS_LIST, params],
    queryFn: () => api.users.searchUsers(params),
  });

  return getUserList;
};

export default useGetUsersList;
