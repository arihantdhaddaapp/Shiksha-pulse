'use client';
import { WelcomeHeader } from '@/components/dashboard/welcome-header';
import { StatsGrid } from '@/components/dashboard/stats-grid';
import { StreakCard } from '@/components/dashboard/streak-card';
import { StudyCharts } from '@/components/dashboard/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { Award } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { MoodTrends } from '@/components/dashboard/mood-trends';
import { JournalingStreakCard } from '@/components/dashboard/journaling-streak-card';
import { AverageMoodCard } from '@/components/dashboard/average-mood-card';
import { RecentSessions } from '@/components/dashboard/recent-sessions';

export default function DashboardPage() {
  const { achievements } = useApp();
  const { t } = useLanguage();
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-6">
      <WelcomeHeader />
      <StatsGrid />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <StudyCharts />
            <RecentSessions />
        </div>
        <div className="space-y-6">
            <StreakCard />
            <MoodTrends />
            <AverageMoodCard />
            <JournalingStreakCard />
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">{t('achievements')}</CardTitle>
                    <Award className="w-5 h-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{t('unlocked_achievements', { unlockedCount, totalCount: achievements.length })}</div>
                    <p className="text-xs text-muted-foreground pt-1">{t('keep_up_great_work')}</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
