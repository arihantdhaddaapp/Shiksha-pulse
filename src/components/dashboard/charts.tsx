'use client';
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useApp } from '@/hooks/use-app';
import { format, subDays, eachDayOfInterval, isSameDay } from 'date-fns';
import { formatDisplayTime } from '@/lib/utils';
import { ChartTooltipContent } from '@/components/ui/chart';

export function StudyCharts() {
  const { sessions } = useApp();

  const weeklyData = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date(),
  }).map(day => {
    const daySessions = sessions.filter(s => isSameDay(s.startTime, day));
    const totalMinutes = daySessions.reduce((sum, s) => sum + s.totalMinutes, 0);
    const avgFocus = daySessions.length > 0 ? daySessions.reduce((sum, s) => sum + s.focusRating, 0) / daySessions.length : null;
    return {
      date: format(day, 'EEE'),
      fullDate: format(day, 'MMM d'),
      totalMinutes,
      avgFocus,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Report</CardTitle>
        <CardDescription>Your study time and focus over the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis tickFormatter={(value) => formatDisplayTime(value)} tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = weeklyData.find(d => d.date === label);
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-1 gap-1">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">{data?.fullDate}</span>
                            <span className="font-bold text-foreground">
                              {formatDisplayTime(payload[0].value as number)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="totalMinutes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
