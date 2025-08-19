import {
  useForm,
  type FieldValues,
  type Resolver,
  type UseFormReturn,
} from 'react-hook-form';
import { memo, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { validateFilters } from '@/lib/utils/validateFilters.ts';
import { flattenObject } from '@/lib/utils/flattenObject.ts';

type Props<T extends FieldValues> = {
  filters: T;
  setFilters: (filters: T) => void;
  resetFilters: () => void;
  schema?: Resolver<T>;
  render: (form: UseFormReturn<T>) => ReactNode;
};

function UniversalFilterForm<T extends FieldValues>(props: Props<T>) {
  const { filters, setFilters, resetFilters, render, schema } = props;

  const { t } = useTranslation();

  const form = useForm<T>({
    values: filters,
    resolver: schema,
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const { handleSubmit, formState, getValues, reset } = form;

  const { isDirty, isSubmitting, isValid } = formState;

  const onSubmit = handleSubmit(setFilters);

  const handleReset = () => {
    resetFilters();
    reset(filters);
  };

  const isResetDisabled = !Object.values(
    validateFilters(flattenObject(getValues())),
  ).length;
  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4 mt-2 mb-2">
        <div className="grid lg:grid-cols-3 gap-y-2 gap-x-4 items-start sm:grid-cols-1">
          {render(form)}
        </div>

        <div className="flex gap-2 justify-end">
          <Button
            type="button"
            variant="secondary"
            disabled={isResetDisabled}
            onClick={handleReset}
          >
            {t('reset')}
          </Button>

          <Button type="submit" disabled={isSubmitDisabled}>
            {t('submit')}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default memo(UniversalFilterForm);
