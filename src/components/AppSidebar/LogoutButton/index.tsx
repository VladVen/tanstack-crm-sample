import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { LogOut } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

import { DropdownMenuItem } from '@/components/ui/dropdown-menu.tsx';

const LogoutButton = () => {
  const { t } = useTranslation('sidebar');
  const navigate = useNavigate();

  const onLogoutHandler = () => {
    // In mobile version after logout sidebar doesn't remove pointer events and login is impossible without reload
    document.body.style.pointerEvents = '';

    navigate({ to: '/logout' });
  };

  return (
    <DropdownMenuItem onClick={onLogoutHandler}>
      <LogOut />

      {t('user.logout')}
    </DropdownMenuItem>
  );
};

export default memo(LogoutButton);
