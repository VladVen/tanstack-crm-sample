import { z } from 'zod';

import { keyWord } from '@/validation/common/keyword.ts';

export const clientsSearchParams = z.object({
  name: keyWord('filters:name').optional(),
  lastName: keyWord('filters:lastName').optional(),
  email: z.string().optional(),
  position: keyWord('filters:position').optional(),
});

export type ClientsParamsType = z.infer<typeof clientsSearchParams>;
