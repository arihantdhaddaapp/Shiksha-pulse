'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Timer, Award, BarChart3, User as UserIcon, Settings, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useApp } from '@/hooks/use-app';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/session', icon: Timer, label: 'New Session' },
  // { href: '/achievements', icon: Award, label: 'Achievements' },
  // { href: '/leaderboard', icon: BarChart3, label: 'Leaderboard' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useApp();

  return (
    <aside className="hidden md:flex w-64 flex-col bg-card border-r fixed h-full">
      <div className="flex items-center justify-center h-20 border-b">
        <h1 className="text-2xl font-bold text-primary">Shiksha Pulse</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-4 py-3 text-card-foreground/70 transition-all hover:bg-primary/10 hover:text-primary',
              pathname === item.href && 'bg-primary/10 text-primary font-semibold'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-4">
           {user && (
            <>
                <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="font-semibold">{user.name}</span>
                    <span className="text-xs text-muted-foreground">Guest Mode</span>
                </div>
            </>
           )}
        </div>
      </div>
    </aside>
  );
}
