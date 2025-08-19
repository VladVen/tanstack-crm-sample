import { useMutation } from '@tanstack/react-query';

import api, { type DepartmentResponse, type ApiError } from '@/api';

const useGetDepartmentsById = (id: string) => {
  const getDepartment = useMutation<DepartmentResponse, ApiError, unknown>({
    mutationFn: () => api.hierarchy.getNestedDepartments(id),
  });

  return getDepartment;
};

export default useGetDepartmentsById;
