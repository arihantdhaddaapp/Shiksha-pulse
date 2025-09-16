'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Timer, Languages, Smile } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useApp } from '@/hooks/use-app';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { useLanguage } from '@/hooks/use-language';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export function Sidebar() {
  const pathname = usePathname();
  const { user } = useApp();
  const { t, language, setLanguage } = useLanguage();

  const navItems = [
    { href: '/dashboard', icon: Home, label: t('dashboard') },
    { href: '/session', icon: Timer, label: t('new_session') },
    { href: '/mood', icon: Smile, label: t('mood_journal') },
  ];

  return (
    <aside className="hidden md:flex w-64 flex-col bg-card border-r fixed h-full">
      <div className="flex items-center justify-center h-20 border-b">
        <h1 className="text-2xl font-bold text-primary">{t('shiksha_pulse')}</h1>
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
      <div className="border-t p-4 space-y-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-start gap-3">
              <Languages className="h-5 w-5" />
              <span>{language === 'en' ? 'English' : 'हिंदी'}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuItem onClick={() => setLanguage('en')}>
              English
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage('hi')}>
              हिंदी (Hindi)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center gap-4">
           {user && (
            <>
                <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="font-semibold">{user.name}</span>
                </div>
            </>
           )}
        </div>
      </div>
    </aside>
  );
}
