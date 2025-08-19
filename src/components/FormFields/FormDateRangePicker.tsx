import React from 'react';
import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import DateRangePicker from '@/components/ui/date-range-picker.tsx';

type Props = ControllerRenderProps<FieldValues, string> & {
  description?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
};

const FormDateRangePicker = (props: Props) => {
  const { label, description, onChange, ...field } = props;

  return (
    <FormItem>
      {!!label && <FormLabel>{label}</FormLabel>}

      <FormControl>
        <DateRangePicker onChange={onChange} {...field} />
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormDateRangePicker);
