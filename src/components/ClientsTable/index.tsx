import React from 'react';
import { useTranslation } from 'react-i18next';

import PageContainer from '@/components/ui/page-container.tsx';
import { DataTable } from '@/components/ui/data-table.tsx';

import ClientsFilters from './filters';
import useClientsTable from './hooks/useClientsTable';

const ClientsTable = () => {
  const {
    totalElements,
    isLoading,
    data,
    page,
    size,
    setPage,
    sorts,
    setSorts,
    columns,
    filters,
    setFilters,
    resetFilters,
  } = useClientsTable();

  const { t } = useTranslation();

  return (
    <PageContainer
      isLoading={isLoading}
      header={{
        title: t('clients:clients'),
        count: totalElements,
      }}
    >
      <ClientsFilters
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
      />

      <DataTable
        columns={columns}
        data={data}
        totalElements={totalElements}
        page={page}
        size={size}
        handlePageChange={setPage}
        sorts={sorts}
        onSort={setSorts}
      />
    </PageContainer>
  );
};

export default React.memo(ClientsTable);
