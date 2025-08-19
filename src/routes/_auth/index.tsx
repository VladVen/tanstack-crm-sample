import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

import { MENU_ITEMS } from '@/components/AppSidebar/menus';
import { useUserStore } from '@/store';

export const Route = createFileRoute('/_auth/')({
  component: AuthLayout,
  beforeLoad: () => {
    const { token } = useUserStore.getState();

    if (token) {
      return redirect({ to: MENU_ITEMS[0].url });
    }
  },
});

function AuthLayout() {
  return <Outlet />;
}
