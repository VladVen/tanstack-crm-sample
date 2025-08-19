import { useTranslation } from 'react-i18next';
import { createFileRoute } from '@tanstack/react-router';

import PageContainer from '@/components/ui/page-container.tsx';
import HierarchyItemBranch from '@/components/HierarchyItemBranch';
import useGetDepartments from '@/queries/hierarchy/useGetDepartments.ts';
import { parseHydra } from '@/lib/utils/parseHydra.ts';
import useTableState from '@/hooks/useTableState.ts';
import { MAX_PAGE_SIZE } from '@/constants';

export const Route = createFileRoute('/_auth/hierarchy')({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation('hierarchy');

  const { page } = useTableState({
    initialRoute: '/_auth/hierarchy',
    navigateRoute: '/hierarchy',
  });

  const { data, isLoading } = useGetDepartments({
    page,
    itemsPerPage: MAX_PAGE_SIZE,
    isMain: true,
  });

  const { content, totalElements } = parseHydra(data);

  return (
    <PageContainer
      isLoading={isLoading}
      header={{
        title: t('title'),
        count: totalElements,
      }}
    >
      {content?.map(branch => (
        <HierarchyItemBranch key={branch.id} branch={branch} />
      ))}
    </PageContainer>
  );
}
