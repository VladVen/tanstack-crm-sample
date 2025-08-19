import { useEffect, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  SignUpFormInputSchema,
  type FormSchemaType,
} from '@/validation/forms/signUp';
import type { ResponseError } from '@/api';

const useSignUpForm = () => {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(SignUpFormInputSchema),
    values: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
    criteriaMode: 'all',
  });

  const { t } = useTranslation();

  const [isAccountCreated, setIsAccountCreated] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting, isValid, errors },
    getValues,
    clearErrors,
    setError,
  } = form;

  const values = getValues();

  // checks if password and confirmPassword are the same and removes error if they are
  useEffect(() => {
    if (
      errors.confirmPassword?.type === z.ZodIssueCode.custom &&
      values.password === values.confirmPassword
    ) {
      clearErrors('confirmPassword');
    }
  }, [clearErrors, errors, values]);

  const onSubmit: SubmitHandler<FormSchemaType> = async ({
    email,
    password,
    lastName,
    firstName,
  }) => {
    try {
      alert(
        JSON.stringify({
          email,
          password,
          lastName,
          firstName,
        }),
      );

      setIsAccountCreated(true);
    } catch (e) {
      const errorMessage = (e as ResponseError).response?.data;

      if (errorMessage?.error === 'validation.error') {
        Object.keys(errorMessage?.errorParameters || {}).forEach(key => {
          setError(key as keyof FormSchemaType, {
            message: t('validation:invalidInput'),
          });
        });
      } else {
        setError('root', {
          message: errorMessage?.error,
        });
      }
    }
  };

  const submitHandler = handleSubmit(onSubmit);

  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;

  return {
    control,
    submitHandler,
    isSubmitDisabled,
    isSubmitting,
    isAccountCreated,
    errors,
    form,
  };
};

export default useSignUpForm;
