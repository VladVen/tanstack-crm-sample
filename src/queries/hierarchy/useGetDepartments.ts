import { useQuery } from '@tanstack/react-query';

import api, {
  type PageDepartmentResponse,
  type ApiError,
  type SearchHierarchyRequest,
} from '@/api';
import { HIERARCHY_QUERY_KEYS } from '@/queries/constants.ts';

const useGetDepartments = (params: SearchHierarchyRequest) => {
  const getDepartments = useQuery<unknown, ApiError, PageDepartmentResponse>({
    queryKey: [HIERARCHY_QUERY_KEYS.DEPARTMENTS_LIST, params],
    queryFn: () => api.hierarchy.getDepartments(params),
  });

  return getDepartments;
};

export default useGetDepartments;
