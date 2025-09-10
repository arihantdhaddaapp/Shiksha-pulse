import { Sidebar } from '@/components/sidebar';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { MobileSidebar } from '@/components/mobile-sidebar';
import { UserSetup } from '@/components/user-setup';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full">
      <UserSetup />
      <Sidebar />
      <div className="flex flex-col w-full md:pl-64">
        <header className="md:hidden sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 z-10">
            <MobileSidebar />
            <h1 className="text-xl font-bold text-primary">Shiksha Pulse</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-background/90">
          {children}
        </main>
      </div>
    </div>
  );
}
