import apiClient from './apiClient';
import type {
  DepartmentResponse,
  PageDepartmentResponse,
  SearchHierarchyRequest,
} from './types';

const hierarchyService = {
  getDepartments: async (
    params: SearchHierarchyRequest,
  ): Promise<PageDepartmentResponse> => {
    const response = await apiClient.get<PageDepartmentResponse>(
      '/company/departments?isRemoved=&isActive=',
      { params },
    );
    return response.data;
  },

  getNestedDepartments: async (id: string): Promise<DepartmentResponse> => {
    const response = await apiClient.get<DepartmentResponse>(
      `/company/departments/${id}`,
    );
    return response.data;
  },
};

export default hierarchyService;
