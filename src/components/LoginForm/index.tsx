import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import ErrorMessage from '@/components/ErrorMessage';
import { Form, FormField } from '@/components/ui/form';
import InputField from '@/components/FormFields/FormInput';

import useLoginForm from './hooks/useLoginForm';

const LoginForm = () => {
  const {
    submitHandler,
    isSubmitDisabled,
    isFieldDisabled,
    control,
    errors,
    form,
  } = useLoginForm();

  const { t } = useTranslation();

  return (
    <Form {...form}>
      <form className={'flex flex-col gap-6'} onSubmit={submitHandler}>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">{t('login:signIn.title')}</h1>

          <p className="text-muted-foreground text-sm text-balance">
            {t('login:signIn.description')}
          </p>
        </div>

        <div className="grid gap-6">
          <FormField
            control={control}
            name="login"
            render={({ field }) => (
              <InputField
                label={t('login:form.login.label')}
                {...field}
                placeholder={t('login:form.login.placeholder')}
                disabled={isFieldDisabled}
              />
            )}
          />

          <div className="grid gap-3">
            <div className="flex items-center">
              <Label htmlFor="password">{t('login:form.password.label')}</Label>

              <Link
                to="/reset-password"
                className="ml-auto rtl:mr-auto rtl:ml-0 text-sm underline-offset-4 hover:underline"
              >
                {t('login:common.forgotPassword')}
              </Link>
            </div>

            <FormField
              control={control}
              name="password"
              render={({ field }) => (
                <InputField
                  {...field}
                  isPassword
                  id="password"
                  placeholder={t('login:form.password.placeholder')}
                  disabled={isFieldDisabled}
                />
              )}
            />

            <ErrorMessage error={errors.root?.message} />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitDisabled}>
            {t('login:common.login')}
          </Button>
        </div>

        <div className="text-center text-sm">
          {t('login:common.noAccount')}{' '}
          <Link to="/sign-up" className="underline underline-offset-4">
            {t('login:common.signUp')}
          </Link>
        </div>
      </form>
    </Form>
  );
};

export default React.memo(LoginForm);
