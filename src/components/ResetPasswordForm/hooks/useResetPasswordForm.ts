import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  ResetPasswordInputSchema,
  type FormSchemaType,
} from '@/validation/forms/resetPassword';
import useResetPassword from '@/queries/auth/useResetPassword.ts';
import type { ResponseError } from '@/api';

const useResetPasswordForm = () => {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(ResetPasswordInputSchema),
    values: {
      login: '',
    },
    mode: 'onChange',
  });

  const [isEmailSend, setIsEmailSend] = useState(false);

  const { forgotPassword } = useResetPassword();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting, isValid, errors },
    setError,
  } = form;

  const onSubmit: SubmitHandler<FormSchemaType> = async data => {
    try {
      await forgotPassword(data);

      setIsEmailSend(true);
    } catch (error) {
      setError('root', {
        message: (error as ResponseError).response?.data.error,
      });
    }
  };

  const submitHandler = handleSubmit(onSubmit);

  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;

  return {
    control,
    submitHandler,
    isSubmitDisabled,
    isEmailSend,
    isSubmitting,
    errors,
    form,
  };
};

export default useResetPasswordForm;
