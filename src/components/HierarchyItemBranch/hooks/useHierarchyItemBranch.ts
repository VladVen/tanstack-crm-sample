import { useCallback, useState } from 'react';

import type { DepartmentResponse } from '@/api';
import useGetDepartments from '@/queries/hierarchy/useGetNestedDepartments.ts';
import { DEFAULT_PAGE_INDEX, PAGE_SIZE } from '@/constants';
import { parseHydra } from '@/lib/utils/parseHydra.ts';

type Props = {
  branch: DepartmentResponse;
};

const useHierarchyItemBranch = (props: Props) => {
  const { branch } = props;

  const { chief, id, users = [] } = branch;

  const [loading, setLoading] = useState(false);
  const [children, setChildren] = useState<Array<DepartmentResponse>>([]);

  // ===== Requests ===== //
  const { mutateAsync } = useGetDepartments({
    page: DEFAULT_PAGE_INDEX,
    itemsPerPage: PAGE_SIZE,
  });

  // ===== Handlers ===== //
  const handleHideChildren = useCallback(() => {
    setChildren([]);
  }, []);

  const handleExpandChildren = useCallback(async () => {
    setLoading(true);
    const response = await mutateAsync({});

    const { content = [] } = parseHydra(response);

    setChildren(content.filter(item => item.parent?.id === id));
    setLoading(false);
  }, [id, mutateAsync]);

  return {
    chief,
    loading,
    children,
    users,
    handleHideChildren,
    handleExpandChildren,
  };
};

export default useHierarchyItemBranch;
