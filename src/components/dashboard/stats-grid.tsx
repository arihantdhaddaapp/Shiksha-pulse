'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { formatDisplayTime } from '@/lib/utils';
import { Hourglass, Calendar, Target, BookHeart } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/hooks/use-language';

export function StatsGrid() {
  const { stats, user } = useApp();
  const { t } = useLanguage();
  const dailyGoalProgress = user ? (stats.todayMinutes / user.dailyGoalMinutes) * 100 : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('todays_study_time')}</CardTitle>
          <Hourglass className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatDisplayTime(stats.todayMinutes, t)}</div>
          <p className="text-xs text-muted-foreground">
            {t('daily_goal', { time: formatDisplayTime(user?.dailyGoalMinutes || 0, t) })}
          </p>
          <Progress value={dailyGoalProgress} className="mt-2 h-2" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('this_weeks_total')}</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatDisplayTime(stats.weeklyMinutes, t)}</div>
          <p className="text-xs text-muted-foreground">{t('sum_of_last_7_days')}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('average_focus')}</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.avgFocus.toFixed(1)} ★</div>
          <p className="text-xs text-muted-foreground">{t('based_on_all_sessions')}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('favorite_subject')}</CardTitle>
          <BookHeart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold truncate">{stats.favoriteSubject}</div>
          <p className="text-xs text-muted-foreground">{t('most_time_spent_this_week')}</p>
        </CardContent>
      </Card>
    </div>
  );
}
