import I18n from '@/i18n';

// Function to get field labels from I18n
export const getFieldLabel = (key: string) => I18n.t(`${key}.label`);
