import { createFileRoute, redirect } from '@tanstack/react-router';

import LoginForm from '@/components/LoginForm';
import SignInContainer from '@/components/SignInContainer';
import { useUserStore } from '@/store';

export const Route = createFileRoute('/login')({
  beforeLoad: async () => {
    const isAuthenticated = !!useUserStore.getState().accessToken;

    if (isAuthenticated) {
      return redirect({ to: '/' });
    }
  },
  component: Login,
});

function Login() {
  return (
    <SignInContainer>
      <LoginForm />
    </SignInContainer>
  );
}
