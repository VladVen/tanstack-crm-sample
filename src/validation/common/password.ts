import { z } from 'zod';

import I18n from '@/i18n';

export const password = z
  .string()
  .min(8, { message: I18n.t('validation:shortPassword', { length: 8 }) })
  .max(256, {
    message: I18n.t('validation:tooLong', {
      field: I18n.t('login:form.password'),
    }),
  });
