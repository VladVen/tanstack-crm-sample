import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';

import FiltersForm from '@/components/FiltersForm';
import { FormField } from '@/components/ui/form.tsx';
import InputField from '@/components/FormFields/FormInput.tsx';
import {
  type ClientsParamsType,
  clientsSearchParams,
} from '@/validation/searchParams/clients.ts';

type Props = {
  filters: ClientsParamsType;
  setFilters: (filters: ClientsParamsType) => void;
  resetFilters: () => void;
};
const ClientsFilters = (props: Props) => {
  const { filters, ...rest } = props;

  const { t } = useTranslation();

  return (
    <FiltersForm
      {...rest}
      filters={{
        name: filters.name ?? '',
        lastName: filters.lastName ?? '',
        email: filters.email ?? '',
        position: filters.position ?? '',
      }}
      schema={zodResolver(clientsSearchParams)}
      render={({ control, formState: { isSubmitting } }) => (
        <>
          <FormField
            control={control}
            name="name"
            render={({ field }) => (
              <InputField
                {...field}
                label={t('filters:name.label')}
                placeholder={t('filters:name.placeholder')}
                disabled={field.disabled || isSubmitting}
              />
            )}
          />
          <FormField
            control={control}
            name="lastName"
            render={({ field }) => (
              <InputField
                {...field}
                label={t('filters:lastName.label')}
                placeholder={t('filters:lastName.placeholder')}
                disabled={field.disabled || isSubmitting}
              />
            )}
          />
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <InputField
                {...field}
                type="email"
                label={t('filters:email.label')}
                placeholder={t('filters:email.placeholder')}
                disabled={field.disabled || isSubmitting}
              />
            )}
          />
          <FormField
            control={control}
            name="position"
            render={({ field }) => (
              <InputField
                {...field}
                label={t('filters:position.label')}
                placeholder={t('filters:position.placeholder')}
                disabled={field.disabled || isSubmitting}
              />
            )}
          />
        </>
      )}
    />
  );
};

export default memo(ClientsFilters);
