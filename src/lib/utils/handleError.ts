import { AxiosError } from 'axios';
import { toast } from 'sonner';

import I18n from '@/i18n';

export type BackendErrorResponse = {
  error: string;
  errorParameters: Record<string, string>;
  message: string;
  timestamp: string;
};

export const handleNetworkError = (error: AxiosError | Error) => {
  const title = I18n.t('errors:error');
  let description: string = I18n.t('errors:internal.server.error');

  if (error instanceof AxiosError && error?.response?.data) {
    const errorData = error.response.data as BackendErrorResponse;
    const errorCode = errorData.error;

    if (errorCode && I18n.exists(`errors:${errorCode}`)) {
      description = I18n.t(`errors:${errorCode}`);
    } else if (
      errorData.message &&
      I18n.exists(`errors:${errorData.message}`)
    ) {
      description = I18n.t(`errors:${errorData.message}`);
    } else {
      description = errorData.message;
    }
  } else if (error.message && I18n.exists(`errors:${error.message}`)) {
    description = error.message;
  }

  toast.error(title, { description });
};
