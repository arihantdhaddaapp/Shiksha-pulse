'use client';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Timer } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/hooks/use-language';

export function WelcomeHeader() {
  const { user } = useApp();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t('welcome_back', { name: user?.name.split(' ')[0] || t('student') })}
        </h1>
        <p className="text-muted-foreground">{t('ready_to_make_today_count')}</p>
      </div>
      <Link href="/session">
        <Button size="lg" className="w-full sm:w-auto">
          <Timer className="mr-2 h-5 w-5" />
          {t('start_new_session')}
        </Button>
      </Link>
    </div>
  );
}
