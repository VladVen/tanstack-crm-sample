import { memo } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  error?: string;
};

const ErrorMessage = ({ error }: Props) => {
  const { t } = useTranslation();
  if (!error) {
    return null;
  }

  return <div className="text-destructive text-sm">{t(`errors:${error}`)}</div>;
};

export default memo(ErrorMessage);
