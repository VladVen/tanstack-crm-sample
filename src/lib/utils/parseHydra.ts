import type { PagedResponse } from '@/api';

export const parseHydra = <T>(data?: PagedResponse<T>) => {
  return {
    totalElements: data?.['hydra:totalItems'],
    content: data?.['hydra:member'],
    search: data?.['hydra:search'],
    view: data?.['hydra:view'],
  };
};
