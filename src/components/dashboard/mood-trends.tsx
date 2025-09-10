"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/hooks/use-app";
import { Smile } from "lucide-react";

const moodEmojis: {[key: string]: string} = {
  '😊': 'Happy',
  '😐': 'Neutral',
  '😟': 'Worried',
  '😢': 'Sad',
  '😴': 'Tired',
  '🤩': 'Excited',
};

export function MoodTrends() {
  const { sessions } = useApp();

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
        <CardTitle className="text-base font-medium">Mood Trends</CardTitle>
        <Smile className="w-5 h-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {mostFrequentMood ? (
          <>
            <div className="text-4xl">{mostFrequentMood}</div>
            <p className="text-xs text-muted-foreground pt-1">
              You've felt {moodEmojis[mostFrequentMood] || 'this way'} most often after studying.
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Log sessions to see your mood trends.</p>
        )}
      </CardContent>
    </Card>
  );
}
