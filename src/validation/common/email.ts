import { z } from 'zod';

import I18n from '@/i18n';

export const email = z
  .string()
  .email({
    message: I18n.t('validation:email'),
  })
  .max(256, {
    message: I18n.t('validation:tooLong', {
      field: I18n.t('login:form.email.label'),
    }),
  });
