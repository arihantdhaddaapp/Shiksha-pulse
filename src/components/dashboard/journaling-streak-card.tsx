"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/hooks/use-app';
import { useLanguage } from '@/hooks/use-language';
import { BookText } from 'lucide-react';

export function JournalingStreakCard() {
  const { journalingStreak, achievements } = useApp();
  const { t } = useLanguage();
  const reflectorBadge = achievements.find(a => a.id === 'reflector');

  const progress = (journalingStreak / 3) * 100;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">{t('journaling_streak')}</CardTitle>
        <BookText className="w-5 h-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {reflectorBadge?.unlocked ? (
          <>
            <div className="text-2xl font-bold">{t('reflector_badge_unlocked')}</div>
            <p className="text-xs text-muted-foreground pt-1">{t('great_job_reflecting')}</p>
          </>
        ) : (
          <>
            <div className="text-2xl font-bold">{t('journaling_streak_days', { days: journalingStreak })}</div>
            <p className="text-xs text-muted-foreground pt-1">
              {t('journal_for_days_more', { count: 3 - journalingStreak })}
            </p>
            <Progress value={progress} className="mt-2 h-2" />
          </>
        )}
      </CardContent>
    </Card>
  );
}
