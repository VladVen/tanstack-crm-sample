import { useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import type { ColumnSort } from '@tanstack/react-table';

import type { FileRouteTypes } from '@/routeTree.gen.ts';
import type { GridParamsType } from '@/validation/searchParams';
import { DEFAULT_PAGE_INDEX } from '@/constants';

type Props = {
  initialRoute: FileRouteTypes['id'];
  navigateRoute: string;
  disableSetPage?: boolean;
};

const useTableState = <T extends GridParamsType>(props: Props) => {
  const { initialRoute, navigateRoute, disableSetPage = false } = props;

  const search = useSearch({
    from: initialRoute,
  });

  const {
    page = DEFAULT_PAGE_INDEX,
    sorts = [],
    ...rest
  } = (search || {}) as T;

  const navigate = useNavigate();

  useEffect(() => {
    if (!disableSetPage) {
      navigate({
        to: navigateRoute,
        search: prev => ({
          ...prev,
          page: DEFAULT_PAGE_INDEX,
        }),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sorts, disableSetPage]);

  const setPage = (newPage: number) => {
    navigate({
      to: navigateRoute,
      search: prev => ({ ...prev, page: newPage }),
    });
  };

  const setSorts = (newSorts: ColumnSort[]) => {
    navigate({
      to: navigateRoute,
      search: prev => ({ ...prev, sorts: newSorts }),
    });
  };

  const setFilters = (filters: Omit<T, 'sorts' | 'page'>) => {
    navigate({
      to: navigateRoute,
      search: prev => ({
        ...prev,
        ...filters,
        page: DEFAULT_PAGE_INDEX,
        sorts: [],
      }),
    });
  };

  const resetFilters = () => {
    navigate({
      to: navigateRoute,
      search: () => ({
        page: DEFAULT_PAGE_INDEX,
        sorts: [],
      }),
    });
  };

  return {
    page,
    sorts,
    setSorts,
    setPage,
    filters: rest,
    setFilters,
    resetFilters,
  };
};

export default useTableState;
