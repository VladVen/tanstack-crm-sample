import { z } from 'zod';

import I18n from '@/i18n';
import { getFieldLabel } from '@/validation/utils';
import { LOGIN_TEMPLATE } from '@/constants';

export const login = (label: string) =>
  z
    .string()
    .min(6, {
      message: I18n.t('validation:minLength', {
        field: getFieldLabel(label),
        minLength: 6,
      }),
    })
    .max(64, {
      message: I18n.t('validation:tooLong', {
        field: getFieldLabel(label),
      }),
    })
    .regex(LOGIN_TEMPLATE, {
      message: I18n.t('validation:login', {
        field: getFieldLabel(label),
      }),
    });
