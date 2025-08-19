import { Users, UserRoundCog } from 'lucide-react';

import { type i18nKey } from '@/i18n';
import { type FileRoutesByTo } from '@/routeTree.gen';

type MenuItem = {
  name: i18nKey;
  url: keyof FileRoutesByTo | string;
  target?: HTMLAnchorElement['target'];
  icon: React.ElementType;
};

export const MENU_ITEMS: Array<MenuItem> = [
  {
    name: 'sidebar:menu.clients',
    url: '/clients',
    icon: Users,
  },
  {
    name: 'sidebar:menu.hierarchy',
    url: '/hierarchy',
    icon: UserRoundCog,
  },
];
