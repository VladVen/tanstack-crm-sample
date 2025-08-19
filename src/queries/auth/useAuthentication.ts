import { useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import api, {
  type ResponseError,
  type SignInRequest,
  type SignInResponse,
} from '@/api';
import { USERS_QUERY_KEYS } from '@/queries/constants.ts';
import { useUserStore } from '@/store/user';

export const useAuthentication = () => {
  const queryClient = useQueryClient();
  const { setUser, clearUser } = useUserStore();

  const onSuccessAuth = useCallback(
    (response: SignInResponse): void => {
      setUser({
        token: response.token,
        refreshToken: response.refresh_token,
        refreshTokenExpiration: response.refresh_token_expiration,
      });

      queryClient.invalidateQueries({
        queryKey: [USERS_QUERY_KEYS.USER_MY_PROFILE],
      });
    },
    [queryClient, setUser],
  );

  const onSignOut = useCallback((): void => {
    clearUser();
    queryClient.clear();
    document.cookie = '';
  }, [clearUser, queryClient]);

  const signInMutate = useMutation<
    SignInResponse,
    ResponseError,
    SignInRequest
  >({
    mutationFn: api.auth.signin,
    onSuccess: onSuccessAuth,
    retry: false,
  });

  const signOutMutate = useMutation<unknown, ResponseError, unknown>({
    mutationFn: api.auth.logout,
    retry: false,
    onSettled: onSignOut,
  });

  const refreshTokenMutate = useMutation<SignInResponse, ResponseError>({
    mutationFn: api.auth.refreshToken,
    onSuccess: onSuccessAuth,
    onError: onSignOut,
  });

  return {
    signInMutate,
    signOutMutate,
    refreshTokenMutate,
    onSuccessAuth,
    onSignOut,
  };
};

export default useAuthentication;
