import { z } from 'zod';
import i18n from 'i18next';

export const ResetPasswordInputSchema = z
  .object({
    login: z.string().nonempty(
      i18n.t('validation:required', {
        field: i18n.t('login:form.login.label'),
      }),
    ),
  })
  .required();

export type FormSchemaType = z.infer<typeof ResetPasswordInputSchema>;
