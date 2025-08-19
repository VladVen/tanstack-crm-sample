import { useTranslation } from 'react-i18next';
import { Link, useMatchRoute } from '@tanstack/react-router';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import type { UserResponse } from '@/api';

import SidebadFooterContent from './SidebarFooterContent';
import { MENU_ITEMS } from './menus';

type Props = {
  user: UserResponse;
  isLoading: boolean;
};

export function AppSidebar({ user, isLoading }: Props) {
  const { t, i18n } = useTranslation();
  const matchRoute = useMatchRoute();

  const isRTL = i18n.language === 'he';

  return (
    <Sidebar collapsible="icon" side={isRTL ? 'right' : 'left'}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {MENU_ITEMS.map(item => (
              <SidebarMenuItem key={item.name as string}>
                <SidebarMenuButton
                  asChild
                  tooltip={t(item.name)}
                  isActive={!!matchRoute({ to: item.url })}
                >
                  <Link to={item.url} target={item?.target}>
                    <item.icon />
                    <span>{t(item.name)}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebadFooterContent user={user} isLoading={isLoading} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
