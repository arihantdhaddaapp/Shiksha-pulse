'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

export function StreakCard() {
  const { currentStreak } = useApp();
  const { streak, days } = currentStreak;
  const progressToNext = (days / (streak.level + 1)) * 100;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <streak.icon className={cn("w-6 h-6", streak.color)} />
          <span>{streak.name}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between">
        <div>
          <div className="text-4xl font-bold">{days} <span className="text-lg font-medium">day streak</span></div>
          <p className="text-sm text-muted-foreground mt-1 italic">"{streak.description}"</p>
        </div>
        <div className="mt-6">
            <Progress value={days > 0 ? (days / 7) * 100 : 5} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2 text-center">
                {days < 7 ? `${7-days} days to Week Warrior!` : "You're a Week Warrior! 👑"}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
