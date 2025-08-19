import { memo, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip.tsx';
import { cn } from '@/lib/utils';

type StatusProps = {
  children?: string;
  className?: string;
  success?: boolean;
  info?: boolean;
  none?: boolean;
  warning?: boolean;
  danger?: boolean;
  hintText?: string;
};

const Status = (props: StatusProps) => {
  const {
    children,
    className,
    none,
    danger,
    warning,
    info,
    success,
    hintText,
  } = props;

  const { t } = useTranslation();

  const statusClasses = useMemo(
    () =>
      cn(
        success && 'bg-green-100 text-green-700 border-green-500',
        info && 'bg-blue-100 text-blue-700 border-blue-500',
        none && 'bg-gray-100 text-gray-700 border-gray-500',
        warning && 'bg-yellow-100 text-yellow-700 border-yellow-500',
        danger && 'bg-red-100 text-red-700 border-red-500',
      ),
    [danger, info, none, success, warning],
  );

  const renderStatus = useCallback(
    () => (
      <div
        className={cn(
          'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          statusClasses,
          className,
        )}
      >
        {t(`status:${children}`)}
      </div>
    ),
    [children, className, statusClasses, t],
  );

  return hintText ? (
    <Tooltip>
      <TooltipTrigger asChild>{renderStatus()}</TooltipTrigger>
      <TooltipContent>{hintText}</TooltipContent>
    </Tooltip>
  ) : (
    renderStatus()
  );
};

export default memo(Status);
