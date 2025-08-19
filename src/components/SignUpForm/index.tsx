import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import ErrorMessage from '@/components/ErrorMessage';
import InputField from '@/components/FormFields/FormInput';
import { Form, FormField } from '@/components/ui/form';

import useSignUpForm from './hooks/useSignUpForm.ts';

const SingUpForm = () => {
  const {
    control,
    submitHandler,
    isSubmitDisabled,
    isSubmitting,
    isAccountCreated,
    errors,
    form,
  } = useSignUpForm();

  const { t } = useTranslation();

  return !isAccountCreated ? (
    <Form {...form}>
      <form className={'flex flex-col gap-6'} onSubmit={submitHandler}>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">{t('login:signUp.title')}</h1>

          <p className="text-muted-foreground text-sm text-balance">
            {t('login:signUp.description')}
          </p>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-3">
            <FormField
              control={control}
              render={({ field }) => (
                <InputField
                  label={t('login:form.firstName.label')}
                  {...field}
                  placeholder={t('login:form.firstName.placeholder')}
                  disabled={isSubmitting}
                />
              )}
              name="firstName"
            />

            <FormField
              control={control}
              render={({ field }) => (
                <InputField
                  label={t('login:form.lastName.label')}
                  {...field}
                  placeholder={t('login:form.lastName.placeholder')}
                  disabled={isSubmitting}
                />
              )}
              name="lastName"
            />

            <FormField
              control={control}
              render={({ field }) => (
                <InputField
                  label={t('login:form.email.label')}
                  {...field}
                  type="email"
                  autoComplete="off"
                  placeholder={t('login:form.email.placeholder')}
                  disabled={isSubmitting}
                />
              )}
              name="email"
            />

            <FormField
              control={control}
              render={({ field }) => (
                <InputField
                  label={t('login:form.password.label')}
                  {...field}
                  isPassword
                  autoComplete="new-password"
                  id="password"
                  placeholder={t('login:form.password.placeholder')}
                  disabled={isSubmitting}
                />
              )}
              name="password"
            />

            <FormField
              control={control}
              render={({ field }) => (
                <InputField
                  {...field}
                  isPassword
                  autoComplete="new-password"
                  placeholder={t('login:form.confirmPassword.placeholder')}
                  disabled={isSubmitting}
                />
              )}
              name="confirmPassword"
            />
          </div>

          <ErrorMessage error={errors.root?.message} />

          <Button type="submit" className="w-full" disabled={isSubmitDisabled}>
            {t('login:common.signUp')}
          </Button>
        </div>

        <div className="text-center text-sm">
          {t('login:common.hasAccount')}
          <Link to="/login" className="underline underline-offset-4">
            {t('login:common.signIn')}
          </Link>
        </div>
      </form>
    </Form>
  ) : (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">
          {t('login:signUp.success')}
        </CardTitle>
      </CardHeader>
    </Card>
  );
};

export default React.memo(SingUpForm);
