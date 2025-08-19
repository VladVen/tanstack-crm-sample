import { z } from 'zod';

import I18n from '@/i18n';
import { getFieldLabel } from '@/validation/utils.ts';

export const keyWord = (label: string) =>
  z
    .string()
    .max(64, {
      message: I18n.t('validation:tooLong', {
        field: getFieldLabel(label),
      }),
    })
    .optional();
