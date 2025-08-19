import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';

import AppSidebar from '@/components/AppSidebar';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import type { FileRoutesById } from '@/routeTree.gen';
import { useUserStore } from '@/store';
import { getMyProfileQueryOptions } from '@/queries/users/getMyProfile.ts';

const AUTH_ROUTES: Set<keyof FileRoutesById> = new Set([
  '/_auth/clients',
  '/_auth/hierarchy',
  '/_auth/logout',
]);

export const Route = createFileRoute('/_auth')({
  beforeLoad: ({ matches }) => {
    const { token } = useUserStore.getState();

    const routeId = matches.map(match => match.routeId).pop();

    if (!token) {
      return redirect({ to: '/login' });
    } else if (routeId !== '/_auth/') {
      if (!AUTH_ROUTES.has(routeId as keyof FileRoutesById)) {
        return redirect({ to: '/' });
      }
    }
  },
  loader: ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(getMyProfileQueryOptions());
  },
  component: Home,
});

function Home() {
  const { data, isLoading } = useSuspenseQuery(getMyProfileQueryOptions());

  return (
    <SidebarProvider>
      <AppSidebar user={data} isLoading={isLoading} />
      <SidebarInset className="max-h-[100dvh]">
        <div className="flex p-3">
          <SidebarTrigger className="-ml-1" />
        </div>

        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
