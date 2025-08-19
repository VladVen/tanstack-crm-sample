import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';

import {
  LoginFormInputSchema,
  type FormSchemaType,
} from '@/validation/forms/login';
import useAuthentication from '@/queries/auth/useAuthentication.ts';
import type { ResponseError } from '@/api';

const useLoginForm = () => {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(LoginFormInputSchema),
    values: {
      login: '',
      password: '',
    },
    mode: 'all',
    criteriaMode: 'firstError',
  });
  const { signInMutate } = useAuthentication();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting, isValid, errors },
    setError,
  } = form;

  const { mutateAsync } = signInMutate;

  const onSubmit: SubmitHandler<FormSchemaType> = async formData => {
    try {
      await mutateAsync(formData);

      navigate({ to: '/' });
    } catch (error) {
      const parsedError = (error as ResponseError).response?.data.error;

      setError('root', {
        message: parsedError,
      });
    }
  };

  const submitHandler = handleSubmit(onSubmit);

  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;

  return {
    submitHandler,
    isSubmitDisabled,
    control,
    isFieldDisabled: isSubmitting,
    errors,
    form,
  };
};

export default useLoginForm;
