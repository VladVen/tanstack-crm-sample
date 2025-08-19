import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import ErrorMessage from '@/components/ErrorMessage';
import InputField from '@/components/FormFields/FormInput';
import { Form, FormField } from '@/components/ui/form';

import useResetPasswordForm from './hooks/useResetPasswordForm.ts';

const ResetPasswordForm = () => {
  const {
    control,
    submitHandler,
    isSubmitDisabled,
    isEmailSend,
    isSubmitting,
    errors,
    form,
  } = useResetPasswordForm();

  const { t } = useTranslation();

  return (
    <div className={'flex flex-col gap-6'}>
      <Card>
        {!isEmailSend ? (
          <>
            <CardHeader>
              <CardTitle className="flex gap-1 items-center">
                {t('login:resetPassword.title')}
              </CardTitle>

              <CardDescription>
                {t('login:resetPassword.description')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={submitHandler}>
                  <div className="flex flex-col gap-6">
                    <FormField
                      control={control}
                      render={({ field }) => (
                        <InputField
                          label={t('login:form.login.label')}
                          {...field}
                          placeholder={t('login:form.login.placeholder')}
                          disabled={isSubmitting}
                        />
                      )}
                      name="login"
                    />

                    <ErrorMessage error={errors.root?.message} />

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitDisabled}
                    >
                      {t('login:common.reset')}
                    </Button>
                  </div>

                  <div className="mt-4 text-center text-sm">
                    {t('login:common.noAccount')}
                    <Link
                      to="/sign-up"
                      className="underline underline-offset-4"
                    >
                      {t('login:common.signUp')}
                    </Link>
                  </div>

                  <div className="text-center text-sm">
                    {t('login:common.hasAccount')}
                    <Link to="/login" className="underline underline-offset-4">
                      {t('login:common.signIn')}
                    </Link>
                  </div>
                </form>
              </Form>
            </CardContent>
          </>
        ) : (
          <CardHeader>
            <CardTitle className="text-center">
              {t('login:resetPassword.success')}
            </CardTitle>
          </CardHeader>
        )}
      </Card>
    </div>
  );
};

export default React.memo(ResetPasswordForm);
