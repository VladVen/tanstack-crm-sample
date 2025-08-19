import React, { type ChangeEvent } from 'react';
import type { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';

import { Input } from '@/components/ui/input';
import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button.tsx';
import { cn } from '@/lib/utils';

type Props = ControllerRenderProps<FieldValues, string> &
  React.ComponentProps<'input'> & {
    description?: string;
    label?: string;
    isMultipleInput?: boolean;
    isPassword?: boolean;
    disableStep?: boolean;
    wrapperClassName?: string;
  };

const FormInput = (props: Props) => {
  const {
    label,
    description,
    wrapperClassName,
    type = 'text',
    className,
    isMultipleInput,
    value,
    onChange,
    isPassword,
    ...field
  } = props;

  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  const parsedValue = isMultipleInput ? value.join(',') : value;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value: newValue },
    } = e;

    if (type !== 'number') {
      onChange(
        isMultipleInput
          ? newValue.split(',').map(item => item.trim())
          : newValue,
      );
    } else {
      onChange(newValue ? Number(newValue) : null);
    }
  };

  return (
    <FormItem className={wrapperClassName}>
      {!!label && <FormLabel htmlFor={field.id}>{label}</FormLabel>}

      <FormControl>
        <div className="relative">
          <Input
            value={parsedValue}
            onChange={handleChange}
            {...field}
            type={isPassword && !showPassword ? 'password' : type}
            className={cn(isPassword && 'pr-10', className)}
          />
          {isPassword && (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={togglePasswordVisibility}
              className="absolute right-0 top-1/2 -translate-y-1/2"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </Button>
          )}
        </div>
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormInput);
