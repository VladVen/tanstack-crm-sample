import { useCallback, memo } from 'react';

import {
  PaginationAssets,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@/components/ui/pagination-assets.tsx';
import { PAGE_SIZE, DEFAULT_PAGE_INDEX } from '@/constants';

type Props = {
  page: number;
  size?: number;
  totalCount: number;
  handlePageChange?: (page: number) => void;
};

const PaginationComponent = (props: Props) => {
  const {
    page = DEFAULT_PAGE_INDEX,
    size = PAGE_SIZE,
    totalCount,
    handlePageChange = () => {},
  } = props;

  const onPageChange = useCallback(
    (pageNumber: number) => {
      handlePageChange(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handlePageChange],
  );

  if (totalCount <= size) {
    return null;
  }

  const totalPages = totalCount ? Math.ceil(totalCount / size) : 1;
  const isFirstPage = page === DEFAULT_PAGE_INDEX;
  const isLastPage = page === totalPages;

  const pagesToShow = Array.from(
    // inner width used to bind pages count to screen width
    { length: Math.min(Math.floor(window.innerWidth / 100), totalPages) },
    (_, i) => Math.max(DEFAULT_PAGE_INDEX, page - 5) + i,
  ).filter(p => p <= totalPages);

  return (
    <PaginationAssets className="mt-4">
      <PaginationContent>
        {!isFirstPage && (
          <PaginationItem>
            <PaginationPrevious onClick={() => onPageChange(page - 1)} />
          </PaginationItem>
        )}

        {page >= 6 && (
          <PaginationItem>
            <PaginationLink onClick={() => onPageChange(DEFAULT_PAGE_INDEX)}>
              1
            </PaginationLink>
          </PaginationItem>
        )}

        {page > 6 && <PaginationEllipsis />}

        {pagesToShow.map(pageNumber => (
          <PaginationItem key={pageNumber}>
            <PaginationLink
              onClick={() => onPageChange(pageNumber)}
              isActive={pageNumber === page}
            >
              {pageNumber}
            </PaginationLink>
          </PaginationItem>
        ))}

        {!pagesToShow.includes(totalPages - 1) && <PaginationEllipsis />}

        {!pagesToShow.includes(totalPages) && (
          <PaginationItem>
            <PaginationLink onClick={() => onPageChange(totalPages)}>
              {totalPages}
            </PaginationLink>
          </PaginationItem>
        )}

        {!isLastPage && (
          <PaginationItem>
            <PaginationNext onClick={() => onPageChange(page + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </PaginationAssets>
  );
};

export default memo(PaginationComponent);
