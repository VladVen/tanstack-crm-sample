import React from 'react';
import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { MultiSelect } from '@/components/ui/multi-select.tsx';
import type { SelectItemType } from '@/types/selectItem.ts';

type Props = ControllerRenderProps<FieldValues, string> & {
  description?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  options: SelectItemType[];
};

const FormMultiSelect = (props: Props) => {
  const { label, description, onChange, value, ...field } = props;

  return (
    <FormItem>
      {!!label && <FormLabel>{label}</FormLabel>}

      <FormControl>
        <MultiSelect
          {...field}
          selectedValues={value}
          onValueChange={onChange}
        />
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormMultiSelect);
