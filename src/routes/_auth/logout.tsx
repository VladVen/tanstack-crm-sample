import { createFileRoute, useNavigate } from '@tanstack/react-router';

import useAuthentication from '@/queries/auth/useAuthentication.ts';
import { useEffectOnce } from '@/hooks/useEffectOnce.tsx';

export const Route = createFileRoute('/_auth/logout')({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  const { signOutMutate } = useAuthentication();
  const { mutateAsync } = signOutMutate;

  useEffectOnce(() => {
    const onLogOut = async () => {
      await mutateAsync({});
      navigate({ to: '/login' });
    };

    onLogOut();
  });

  return <div />;
}
