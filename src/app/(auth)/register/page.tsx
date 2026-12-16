import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import RegisterForm from '@/components/feature/auth/RegisterForm';
import { isDemoMode } from '@/lib/demo-mode';

export const metadata: Metadata = {
  title: 'Register',
};

export default function RegisterPage() {
  // Registration is disabled in the public demo (the backend also rejects it)
  if (isDemoMode) {
    redirect('/login');
  }
  return <RegisterForm />;
}
