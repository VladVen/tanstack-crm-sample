import { useTranslation } from 'react-i18next';

import type { ColumnDef } from '@/components/ui/data-table.tsx';
import CopyToClipboard from '@/components/CopyToClipboard';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar.tsx';
import useGetUsersList from '@/queries/users/useGetUsersList.ts';
import { type UserResponse } from '@/api';
import { PAGE_SIZE } from '@/constants';
import useTableState from '@/hooks/useTableState.ts';
import { parseHydra } from '@/lib/utils/parseHydra.ts';
import { validateFilters } from '@/lib/utils/validateFilters';

const useClientsTable = () => {
  const { sorts, setSorts, page, setPage, filters, setFilters, resetFilters } =
    useTableState({
      initialRoute: '/_auth/clients',
      navigateRoute: '/clients',
    });

  const { data, isLoading } = useGetUsersList({
    page,
    itemsPerPage: PAGE_SIZE,
    ...validateFilters(filters),
  });

  const { t } = useTranslation();

  const { totalElements = 0, content = [] } = parseHydra(data);

  const columns: ColumnDef<UserResponse>[] = [
    {
      accessorKey: 'avatar',
      header: t('table:avatar'),
      cell: ({ row }) => {
        const { image, fullName } = row.original;
        return (
          <Avatar className="h-8 w-8 rounded-lg">
            <AvatarImage src={image?.contentUrl} alt={fullName} />
            <AvatarFallback className="rounded-lg">
              {fullName[0]}
            </AvatarFallback>
          </Avatar>
        );
      },
    },
    {
      accessorKey: 'name',
      header: t('table:name'),
    },
    {
      accessorKey: 'lastName',
      header: t('table:lastName'),
    },
    {
      accessorKey: 'position',
      header: t('table:position'),
    },
    {
      accessorKey: 'email',
      header: t('table:email'),
      cell: ({ row }) => {
        const { email } = row.original;
        return <CopyToClipboard text={email}>{email}</CopyToClipboard>;
      },
    },
  ];

  return {
    totalElements,
    totalPages: Math.ceil(totalElements / PAGE_SIZE),
    size: PAGE_SIZE,
    data: content,
    isLoading,
    page,
    setPage,
    sorts,
    setSorts,
    columns,
    filters,
    setFilters,
    resetFilters,
  };
};

export default useClientsTable;
