'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/hooks/use-language';
import { StreakShareDialog } from './streak-share-dialog';

export function StreakCard() {
  const { currentStreak } = useApp();
  const { t } = useLanguage();
  const { streak, days } = currentStreak;
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Card 
        className="flex flex-col cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <streak.icon className={cn("w-6 h-6", streak.color)} />
            <span>{streak.name}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col flex-grow justify-between">
          <div>
            <div className="text-4xl font-bold">{days} <span className="text-lg font-medium">{t('day_streak')}</span></div>
            <p className="text-sm text-muted-foreground mt-1 italic">"{streak.description}"</p>
          </div>
          <div className="mt-6">
              <Progress value={days > 0 ? (days / 7) * 100 : 5} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2 text-center">
                  {days < 7 ? t('days_to_week_warrior', { count: 7 - days }) : t('youre_a_week_warrior')}
              </p>
          </div>
        </CardContent>
      </Card>
      <StreakShareDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        streak={streak}
        days={days}
      />
    </>
  );
}
