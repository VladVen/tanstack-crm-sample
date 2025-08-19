import { useMutation } from '@tanstack/react-query';

import api, {
  type PageDepartmentResponse,
  type ApiError,
  type SearchHierarchyRequest,
} from '@/api';

const useGetDepartments = (params: SearchHierarchyRequest) => {
  const getDepartments = useMutation<PageDepartmentResponse, ApiError, unknown>(
    {
      mutationFn: () => api.hierarchy.getDepartments(params),
    },
  );

  return getDepartments;
};

export default useGetDepartments;
