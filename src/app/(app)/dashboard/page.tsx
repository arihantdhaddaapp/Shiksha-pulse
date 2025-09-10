'use client';
import { WelcomeHeader } from '@/components/dashboard/welcome-header';
import { StatsGrid } from '@/components/dashboard/stats-grid';
import { StreakCard } from '@/components/dashboard/streak-card';
import { StudyCharts } from '@/components/dashboard/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { Award, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MoodTrends } from '@/components/dashboard/mood-trends';

export default function DashboardPage() {
  const { achievements } = useApp();
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-6">
      <WelcomeHeader />
      <StatsGrid />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <StudyCharts />
        </div>
        <div className="space-y-6">
            <StreakCard />
            <MoodTrends />
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">Achievements</CardTitle>
                    <Award className="w-5 h-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{unlockedCount} / {achievements.length} unlocked</div>
                    <p className="text-xs text-muted-foreground pt-1">Keep up the great work!</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
