import React from 'react';
import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import Checkbox from '@/components/ui/checkbox.tsx';

type Props = ControllerRenderProps<FieldValues, string> & {
  description?: string;
  label?: string;
  disabled?: boolean;
  id?: string;
  wrapperClassName?: string;
  className?: string;
  customDescription?: React.ReactNode;
};

const FormCheckbox = (props: Props) => {
  const {
    label,
    description,
    wrapperClassName,
    value,
    onChange,
    customDescription,
    ...field
  } = props;

  return (
    <FormItem className={wrapperClassName}>
      <div className="flex gap-2">
        <FormControl>
          <Checkbox {...field} checked={value} onCheckedChange={onChange} />
        </FormControl>

        {!!label && <FormLabel htmlFor={field.id}>{label}</FormLabel>}
      </div>

      {description ? (
        <FormDescription>{description}</FormDescription>
      ) : (
        customDescription
      )}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormCheckbox);
