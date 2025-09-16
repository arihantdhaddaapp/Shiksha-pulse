"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/hooks/use-app";
import { useLanguage } from "@/hooks/use-language";
import { SmilePlus } from "lucide-react";
import { useMemo } from "react";

export function AverageMoodCard() {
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

  const moodValues: {[key: string]: number} = {
    '😢': 1,
    '😴': 2,
    '😟': 3,
    '😐': 4,
    '😊': 5,
    '🤩': 6,
  };

  const valueToMood: {[key: number]: string} = {
    1: '😢',
    2: '😴',
    3: '😟',
    4: '😐',
    5: '😊',
    6: '🤩',
  };

  const averageMood = useMemo(() => {
    const moodsWithValues = sessions.map(s => s.userMood).filter(m => m && moodValues[m]);
    if (moodsWithValues.length === 0) {
      return null;
    }
    const totalValue = moodsWithValues.reduce((sum, mood) => sum + moodValues[mood!], 0);
    const averageValue = Math.round(totalValue / moodsWithValues.length);
    const averageEmoji = valueToMood[averageValue];
    
    if(!averageEmoji) return null;
    
    return {
      emoji: averageEmoji,
      label: moodEmojis[averageEmoji],
    };
  }, [sessions, t]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">{t('average_mood')}</CardTitle>
        <SmilePlus className="w-5 h-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {averageMood ? (
          <>
            <div className="text-4xl">{averageMood.emoji}</div>
            <p className="text-xs text-muted-foreground pt-1">
              {t('your_average_mood_is', { mood: averageMood.label })}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{t('log_sessions_for_mood')}</p>
        )}
      </CardContent>
    </Card>
  );
}
