import { z } from 'zod';

import I18n from '@/i18n';
import { PASSWORD_TEMPLATE } from '@/constants';
import { email } from '@/validation/common/email.ts';
import { password } from '@/validation/common/password.ts';
import { firstName } from '@/validation/common/firstName.ts';
import { lastName } from '@/validation/common/lastName.ts';

export const SignUpFormInputSchema = z
  .object({
    firstName: firstName('login:form.firstName'),
    lastName: lastName('login:form.lastName'),
    email,
    password: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
    confirmPassword: password,
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['confirmPassword'],
        message: I18n.t('validation:passwordNotMatch'),
      });
    }
  });

export type FormSchemaType = z.infer<typeof SignUpFormInputSchema>;
