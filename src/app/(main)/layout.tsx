import Header from '@/components/layout/header';
import SidebarMenu from '@/components/layout/sidebar-menu';
import DemoBanner from '@/components/layout/demo-banner';
import { auth } from '@/lib/auth';
import { isDemoMode } from '@/lib/demo-mode';
import { redirect } from 'next/navigation';
import { Toaster } from 'sonner';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }
  return (
    <div className="flex min-h-screen">
      <SidebarMenu />
      <div className="w-full">
        {isDemoMode && <DemoBanner />}
        <Header user={session?.user} />
        <div>{children}</div>
        <Toaster richColors position="top-center" />
      </div>
    </div>
  );
}
