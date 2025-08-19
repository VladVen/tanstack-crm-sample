import { toast } from 'sonner';

import i18n from '@/i18n';

export const copyText = async (text?: string | number): Promise<void> => {
  if (!navigator?.clipboard || !text) {
    toast.error(i18n.t('error'), { description: 'copyFailed' });

    return;
  }

  try {
    await navigator.clipboard.writeText(text.toString());
    toast.success(i18n.t('copied'));
  } catch {
    toast.error(i18n.t('error'), { description: i18n.t('copyFailed') });
  }
};
