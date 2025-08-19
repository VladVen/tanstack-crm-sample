import { z } from 'zod';
import i18n from 'i18next';

import { password } from '@/validation/common/password.ts';

export const LoginFormInputSchema = z
  .object({
    login: z.string().nonempty(
      i18n.t('validation:required', {
        field: i18n.t('login:form.login.label'),
      }),
    ),
    password,
  })
  .required();

export type FormSchemaType = z.infer<typeof LoginFormInputSchema>;
