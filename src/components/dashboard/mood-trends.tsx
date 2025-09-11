"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/hooks/use-app";
import { useLanguage } from "@/hooks/use-language";
import { Smile } from "lucide-react";

export function MoodTrends() {
  const { sessions } = useApp();
  const { t } = useLanguage();

  const moodEmojis: {[key: string]: string} = {
    '😢': t('sad'),
    '😴': t('tired'),
    '😟': t('anxious'),
    '😐': t('neutral'),
    '😊': t('happy'),
    '🤩': t('excited'),
  };

  const moodCounts = sessions.reduce((acc, session) => {
    if (session.userMood) {
      acc[session.userMood] = (acc[session.userMood] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const mostFrequentMood = Object.keys(moodCounts).length > 0
    ? Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0]
    : null;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">{t('mood_trends')}</CardTitle>
        <Smile className="w-5 h-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {mostFrequentMood ? (
          <>
            <div className="text-4xl">{mostFrequentMood}</div>
            <p className="text-xs text-muted-foreground pt-1">
              {t('most_frequent_mood', { mood: moodEmojis[mostFrequentMood] || 'this way' })}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{t('log_sessions_for_mood')}</p>
        )}
      </CardContent>
    </Card>
  );
}
