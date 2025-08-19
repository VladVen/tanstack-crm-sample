import React from 'react';
import type { DateRange } from 'react-day-picker';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  placeholder?: string;
  value: { from: string; to: string };
  onChange: (value?: { from: string; to: string }) => void;
};

const DateRangePicker = (props: Props) => {
  const { value, onChange, className, placeholder } = props;

  const parsedValues = {
    from: value.from ? new Date(value.from) : undefined,
    to: value.to ? new Date(value.to) : undefined,
  };

  const handleChange = (dates?: DateRange) => {
    onChange({
      from: dates?.from ? format(dates.from, 'yyyy-MM-dd') : '',
      to: dates?.to ? format(dates.to, 'yyyy-MM-dd') : '',
    });
  };

  return (
    <div className={cn('grid gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={'outline'}
            className={cn(
              'w-full justify-start text-left font-normal',
              !value && 'text-muted-foreground',
            )}
          >
            <CalendarIcon className="text-muted-foreground" />
            {value?.from ? (
              value.to ? (
                <>
                  {format(value.from, 'yyyy-MM-dd')} -{' '}
                  {format(value.to, 'yyyy-MM-dd')}
                </>
              ) : (
                format(value.from, 'yyyy-MM-dd')
              )
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            captionLayout="dropdown"
            defaultMonth={parsedValues?.from}
            selected={parsedValues}
            onSelect={handleChange}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default React.memo(DateRangePicker);
