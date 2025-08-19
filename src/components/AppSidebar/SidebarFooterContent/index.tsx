import { memo } from 'react';
import { ChevronsUpDown } from 'lucide-react';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Spinner } from '@/components/ui/spinner.tsx';
import type { UserResponse } from '@/api/types.ts';

import LogoutButton from '../LogoutButton';

type Props = {
  user: UserResponse;
  isLoading: boolean;
};

const SidebarFooterContent = (props: Props) => {
  const { user, isLoading } = props;

  const { isMobile } = useSidebar();

  const {
    fullName,
    email,
    image: { contentUrl },
  } = user ?? {};

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {!isLoading ? (
                <>
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={contentUrl} alt={fullName} />
                    <AvatarFallback className="rounded-lg">{`${fullName[0]}`}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{fullName}</span>
                    <span className="truncate text-xs">{email}</span>
                  </div>
                </>
              ) : (
                <Spinner size="small" />
              )}
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? 'bottom' : 'right'}
            align="end"
            sideOffset={4}
          >
            <LogoutButton />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

export default memo(SidebarFooterContent);
