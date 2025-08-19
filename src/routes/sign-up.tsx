import { createFileRoute } from '@tanstack/react-router';

import SignUpForm from '@/components/SignUpForm';
import SignInContainer from '@/components/SignInContainer';

export const Route = createFileRoute('/sign-up')({
  component: SignUp,
});

function SignUp() {
  return (
    <SignInContainer>
      <SignUpForm />
    </SignInContainer>
  );
}
