import { useTranslation } from 'react-i18next';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { type QueryClient } from '@tanstack/react-query';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { LanguageToggle } from '@/components/ui/language-toggle.tsx';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import NotFoundComponent from '@/components/NotFoundComponent';
import { cn } from '@/lib/utils';

const RootRouter = () => {
  const { i18n } = useTranslation();

  const isRTL = i18n.language === 'he';

  return (
    <>
      <div className={cn('flex fixed z-1 top-2', isRTL ? 'left-4' : 'right-4')}>
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="z-2">
        <Outlet />
      </div>
      <ReactQueryDevtools buttonPosition="bottom-right" />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
};

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  component: RootRouter,
  notFoundComponent: () => {
    return <NotFoundComponent />;
  },
});
