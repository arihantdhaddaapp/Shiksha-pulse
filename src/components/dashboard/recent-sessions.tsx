"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useApp } from "@/hooks/use-app";
import { useLanguage } from "@/hooks/use-language";
import { format } from "date-fns";
import { List } from "lucide-react";

export function RecentSessions() {
  const { sessions } = useApp();
  const { t } = useLanguage();

  const recentSessions = sessions.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List className="w-5 h-5" /> {t('recent_sessions')}
        </CardTitle>
        <CardDescription>{t('your_last_5_sessions')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentSessions.length > 0 ? (
            recentSessions.map((session) => (
              <div key={session.id} className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{session.subject}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(session.startTime, "MMMM d, yyyy")}
                  </p>
                </div>
                <div className="text-right">
                    <p className="font-semibold">{session.displayTime}</p>
                    <p className="text-sm text-muted-foreground">{session.focusRating} ★</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">{t('no_sessions_yet')}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
