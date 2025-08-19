import { z } from 'zod';

import { DEFAULT_PAGE_INDEX } from '@/constants';

const ColumnSort = z.object({
  desc: z.boolean(),
  id: z.string(),
});

export const searchParams = z.object({
  page: z.number().default(DEFAULT_PAGE_INDEX),
  sorts: z.array(ColumnSort).default([]),
});

export type GridParamsType = z.infer<typeof searchParams>;
