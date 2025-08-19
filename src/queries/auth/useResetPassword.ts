import { useMutation } from '@tanstack/react-query';

import api, { type ForgotPasswordRequest, type ResponseError } from '@/api';

const useResetPassword = () => {
  const { mutateAsync: forgotPassword } = useMutation<
    void,
    ResponseError,
    ForgotPasswordRequest
  >({
    mutationFn: api.auth.forgotPassword,
  });

  return {
    forgotPassword,
  };
};

export default useResetPassword;
