
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/hooks/use-app';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { isToday, isWithinInterval, subDays, format } from 'date-fns';
import { Save, BarChart3, History, SmilePlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Session } from '@/lib/types';

const moodEmojis: {[key: string]: string} = {
  '😢': 'sad',
  '😴': 'tired',
  '😟': 'anxious',
  '😐': 'neutral',
  '😊': 'happy',
  '🤩': 'excited',
};

export default function MoodJournalPage() {
  const { sessions, setSessions } = useApp();
  const { t } = useLanguage();
  
  const todaySession = useMemo(() => sessions.find(s => isToday(s.startTime)), [sessions]);

  const [editableSession, setEditableSession] = useState<Session | null>(null);

  useEffect(() => {
    if (todaySession) {
      setEditableSession(JSON.parse(JSON.stringify(todaySession)));
    } else {
      setEditableSession(null);
    }
  }, [todaySession]);

  const handleSave = () => {
    if (editableSession) {
      const updatedSessions = sessions.map(s => s.id === editableSession.id ? editableSession : s);
      setSessions(updatedSessions);
      setEditableSession(JSON.parse(JSON.stringify(editableSession)));
    }
  };

  const moodCounts = useMemo(() => {
    return sessions.reduce((acc, session) => {
        if (session.userMood) {
            acc[session.userMood] = (acc[session.userMood] || 0) + 1;
        }
        return acc;
    }, {} as Record<string, number>);
  }, [sessions]);

  const mostFrequentMood = useMemo(() => {
    return Object.keys(moodCounts).length > 0
      ? Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0]
      : null;
  }, [moodCounts]);

  const last3DaysMoods = useMemo(() => {
    const threeDaysAgo = subDays(new Date(), 2);
    return sessions
      .filter(s => isWithinInterval(s.startTime, { start: threeDaysAgo, end: new Date() }))
      .sort((a, b) => b.startTime - a.startTime);
  }, [sessions]);

  const allMoods = useMemo(() => {
    return sessions.filter(s => s.userMood).sort((a, b) => b.startTime - a.startTime);
  }, [sessions]);

  const moodValues: {[key: string]: number} = {
    '😢': 1, '😴': 2, '😟': 3, '😐': 4, '😊': 5, '🤩': 6,
  };
  const valueToMood: {[key: number]: string} = {
    1: '😢', 2: '😴', 3: '😟', 4: '😐', 5: '😊', 6: '🤩',
  };

  const averageMood = useMemo(() => {
    const moodsWithValues = sessions.map(s => s.userMood).filter(m => m && moodValues[m]);
    if (moodsWithValues.length === 0) return null;
    
    const totalValue = moodsWithValues.reduce((sum, mood) => sum + moodValues[mood!], 0);
    const averageValue = Math.round(totalValue / moodsWithValues.length);
    const averageEmoji = valueToMood[averageValue];
    
    if(!averageEmoji) return null;
    
    return {
      emoji: averageEmoji,
      label: t(moodEmojis[averageEmoji]),
    };
  }, [sessions, t]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">{t('mood_journal')}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t('todays_entry')}</CardTitle>
                <CardDescription>{t('todays_entry_desc')}</CardDescription>
              </div>
              {editableSession && (
                <Button variant="ghost" size="icon" onClick={handleSave}>
                  <Save className="h-5 w-5" />
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {editableSession ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">{t('how_are_you_feeling_today')}</label>
                     <div className="flex justify-between gap-1 pt-2">
                        {Object.entries(moodEmojis).map(([emoji]) => (
                          <button
                            key={emoji}
                            onClick={() => setEditableSession(s => s ? {...s, userMood: emoji} : null)}
                            className={cn(
                              'flex flex-col items-center gap-1 p-2 rounded-lg transition-all w-1/6',
                              editableSession.userMood === emoji ? 'bg-primary/20 scale-105' : 'hover:bg-accent/50'
                            )}
                          >
                            <span className="text-3xl">{emoji}</span>
                            <span className="text-xs text-muted-foreground">{t(moodEmojis[emoji])}</span>
                          </button>
                        ))}
                      </div>
                  </div>
                   <div>
                    <label htmlFor="today-note" className="text-sm font-medium">{t('todays_note')}</label>
                    <Textarea
                        id="today-note"
                        value={editableSession.learningNote || ''}
                        onChange={(e) => setEditableSession(s => s ? {...s, learningNote: e.target.value} : null)}
                        placeholder={t('note_placeholder')}
                        className="mt-2"
                        rows={4}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">{t('no_session_today')}</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><History className="w-5 h-5" /> {t('mood_history')}</CardTitle>
              <CardDescription>{t('all_your_past_moods')}</CardDescription>
            </CardHeader>
            <CardContent className="max-h-96 overflow-y-auto">
              <div className="space-y-4">
                {allMoods.length > 0 ? allMoods.map(session => (
                  <div key={session.id} className="flex items-start gap-4">
                    <div className="text-3xl">{session.userMood}</div>
                    <div className="flex-1">
                      <p className="font-semibold">{format(session.startTime, 'MMMM d, yyyy')}</p>
                      <p className="text-sm text-muted-foreground">{session.learningNote || t('no_note_provided')}</p>
                    </div>
                  </div>
                )) : (
                  <p className="text-muted-foreground">{t('no_moods_logged')}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5"/>{t('mood_summary')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div>
                    <h4 className="font-semibold text-sm mb-2">{t('overall_counts')}</h4>
                    {Object.keys(moodEmojis).length > 0 ? (
                        <div className="grid grid-cols-3 gap-2">
                        {Object.entries(moodEmojis).map(([emoji, label]) => (
                            <div key={emoji} className="flex items-center gap-2 text-sm p-1 rounded-md bg-muted/50">
                                <span className="text-xl">{emoji}</span>
                                <span>{moodCounts[emoji] || 0}</span>
                            </div>
                        ))}
                        </div>
                    ) : <p className="text-sm text-muted-foreground">{t('no_moods_logged')}</p>}
                </div>

                <div>
                    <h4 className="font-semibold text-sm mb-2">{t('most_common_mood')}</h4>
                    {mostFrequentMood ? (
                        <div className="flex items-center gap-2">
                            <span className="text-3xl">{mostFrequentMood}</span>
                            <span className="font-semibold">{t(moodEmojis[mostFrequentMood])}</span>
                        </div>
                    ) : <p className="text-sm text-muted-foreground">{t('not_enough_data')}</p>}
                </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><SmilePlus className="w-5 h-5"/>{t('average_mood')}</CardTitle>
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
                <p className="text-sm text-muted-foreground">{t('not_enough_data')}</p>
              )}
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><History className="w-5 h-5"/>{t('last_3_days')}</CardTitle>
            </CardHeader>
             <CardContent>
                <div className="space-y-3">
                    {last3DaysMoods.length > 0 ? last3DaysMoods.map(s => (
                        <div key={s.id} className="flex items-center gap-3">
                            <span className="text-2xl">{s.userMood}</span>
                             <div>
                                <p className="text-sm font-medium">{format(s.startTime, 'EEEE')}</p>
                                <p className="text-xs text-muted-foreground">{s.learningNote?.substring(0,30) || t('no_note_provided')}{s.learningNote && s.learningNote.length > 30 ? '...' : ''}</p>
                            </div>
                        </div>
                    )) : (
                        <p className="text-sm text-muted-foreground">{t('no_moods_last_3_days')}</p>
                    )}
                </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
