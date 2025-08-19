import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef as BaseColumnDef,
  type ColumnSort,
  type Column,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx';
import Pagination from '@/components/ui/pagination.tsx';
import { cn } from '@/lib/utils';
import { PAGE_SIZE } from '@/constants';

// Extended ColumnDef type with hidden and pinned properties
export type ColumnDef<TData, TValue = unknown> = BaseColumnDef<
  TData,
  TValue
> & {
  hidden?: boolean;
  pinned?: 'left' | 'right';
};

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalElements?: number;
  size?: number;
  handlePageChange?: (page: number) => void;
  page?: number;
  paginationDisabled?: boolean;
  sorts: ColumnSort[];
  onSort: (value: ColumnSort[]) => void;
}

export function DataTable<TData, TValue>(props: DataTableProps<TData, TValue>) {
  const {
    data,
    columns,
    totalElements = 0,
    size = PAGE_SIZE,
    page = 0,
    handlePageChange,
    paginationDisabled = false,
    sorts,
    onSort,
  } = props;

  const { t } = useTranslation();

  // Filter out hidden columns and organize by pinned status
  const { visibleColumns } = useMemo(() => {
    const filtered = columns.filter(column => !column.hidden);

    return {
      visibleColumns: filtered,
      leftPinnedColumns: filtered.filter(column => column.pinned === 'left'),
      rightPinnedColumns: filtered.filter(column => column.pinned === 'right'),
      unpinnedColumns: filtered.filter(column => !column.pinned),
    };
  }, [columns]);

  // Helper function to get column CSS class based on pinned status
  const getColumnClassName = (column: Column<TData>) => {
    const columnDef = column.columnDef as ColumnDef<TData, TValue>;

    if (columnDef.pinned === 'left') {
      return 'sticky left-0 z-10 bg-background after:absolute after:right-0 after:top-0 after:bottom-0 after:w-[1px] after:bg-border';
    } else if (columnDef.pinned === 'right') {
      return 'sticky right-0 z-10 bg-background before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[1px] before:bg-border';
    }
    return '';
  };

  const table = useReactTable({
    data,
    columns: visibleColumns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    rowCount: totalElements,
    manualSorting: true,
    state: {
      sorting: sorts,
    },
    onSortingChange: updaterOrValue => {
      const newSortingState =
        typeof updaterOrValue === 'function'
          ? updaterOrValue(sorts)
          : updaterOrValue;

      return onSort(newSortingState);
    },
  });

  return (
    <div className="rounded-md border overflow-x-auto relative">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => {
                return (
                  <TableHead
                    key={header.id}
                    className={cn(
                      'text-start',
                      getColumnClassName(header.column),
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map(row => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && 'selected'}
              >
                {row.getVisibleCells().map(cell => (
                  <TableCell
                    key={cell.id}
                    className={getColumnClassName(cell.column)}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                {t('noResults')}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {!paginationDisabled && (
        <Pagination
          size={size}
          totalCount={totalElements}
          handlePageChange={handlePageChange}
          page={page}
        />
      )}
    </div>
  );
}
