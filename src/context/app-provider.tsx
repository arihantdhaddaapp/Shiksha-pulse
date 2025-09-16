"use client";

import React, { createContext, useState, useMemo, useCallback, useEffect } from 'react';
import type { User, Session, Achievement, Streak } from '@/lib/types';
import { ACHIEVEMENTS_DATA, STREAKS_DATA } from '@/lib/data';
import { isSameDay, subDays, differenceInCalendarDays, startOfDay } from 'date-fns';
import { processSession as processSessionAction } from '@/lib/actions';
import { formatDisplayTime } from '@/lib/utils';
import { useLanguage } from '@/hooks/use-language';

export interface AppContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  sessions: Session[];
  setSessions: React.Dispatch<React.SetStateAction<Session[]>>;
  achievements: Achievement[];
  currentStreak: { streak: Streak; days: number };
  journalingStreak: number;
  stats: {
    todayMinutes: number;
    weeklyMinutes: number;
    avgFocus: number;
    favoriteSubject: string;
  };
  addSession: (session: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => Promise<Session>;
  isLoading: boolean;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const storedSessions = localStorage.getItem('shiksha-pulse-sessions');
    if (storedSessions) {
      setSessions(JSON.parse(storedSessions));
    }
    setIsLoading(false);
  }, []);
  
  useEffect(() => {
    if(!isLoading) {
        localStorage.setItem('shiksha-pulse-sessions', JSON.stringify(sessions));
    }
  }, [sessions, isLoading]);


  const addSession = useCallback(async (sessionData: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => {
    setIsLoading(true);
    try {
      const processedSession = await processSessionAction(sessionData);
      const newSession: Session = {
        ...sessionData,
        ...processedSession,
        displayTime: formatDisplayTime(processedSession.totalMinutes, t),
        id: new Date().toISOString(),
      };
      setSessions(prev => [...prev, newSession].sort((a,b) => b.startTime - a.startTime));
      return newSession;
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const { currentStreak, stats, achievements, journalingStreak } = useMemo(() => {
    const today = new Date();
    const oneWeekAgo = subDays(today, 6);

    const todayMinutes = sessions
      .filter(s => isSameDay(s.startTime, today))
      .reduce((sum, s) => sum + s.totalMinutes, 0);

    const weeklyMinutes = sessions
      .filter(s => s.startTime >= oneWeekAgo)
      .reduce((sum, s) => sum + s.totalMinutes, 0);

    const avgFocus = sessions.length > 0
      ? sessions.reduce((sum, s) => sum + s.focusRating, 0) / sessions.length
      : 0;

    const subjectCounts = sessions.reduce<Record<string, number>>((acc, s) => {
      acc[s.subject] = (acc[s.subject] || 0) + s.totalMinutes;
      return acc;
    }, {});
    const favoriteSubject = Object.keys(subjectCounts).length > 0
      ? Object.entries(subjectCounts).sort((a, b) => b[1] - a[1])[0][0]
      : t('none');

    const uniqueStudyDays = [...new Set(sessions.map(s => startOfDay(s.startTime).getTime()))].sort((a, b) => b - a);
    let streakDays = 0;
    if (uniqueStudyDays.length > 0) {
      const isStudiedToday = isSameDay(uniqueStudyDays[0], today);
      const isStudiedYesterday = uniqueStudyDays.length > 1 && isSameDay(uniqueStudyDays[0], subDays(today, 1));
      
      if (isStudiedToday || isStudiedYesterday) {
        streakDays = 1;
        for (let i = 0; i < uniqueStudyDays.length - 1; i++) {
          const diff = differenceInCalendarDays(uniqueStudyDays[i], uniqueStudyDays[i+1]);
          if (diff === 1) {
            streakDays++;
          } else {
            break;
          }
        }
        if(!isStudiedToday) streakDays--;
      }
    }
    
    // Calculate journaling streak
    const uniqueJournalingDays = [...new Set(sessions.filter(s => s.learningNote).map(s => startOfDay(s.startTime).getTime()))].sort((a, b) => b - a);
    let journalingStreakDays = 0;
    if (uniqueJournalingDays.length > 0) {
        const hasJournaledToday = isSameDay(uniqueJournalingDays[0], today);
        const hasJournaledYesterday = uniqueJournalingDays.length > 1 && isSameDay(uniqueJournalingDays[0], subDays(today, 1));

        if (hasJournaledToday || hasJournaledYesterday) {
            journalingStreakDays = 1;
            for (let i = 0; i < uniqueJournalingDays.length - 1; i++) {
                const diff = differenceInCalendarDays(uniqueJournalingDays[i], uniqueJournalingDays[i+1]);
                if (diff === 1) {
                    journalingStreakDays++;
                } else {
                    break;
                }
            }
             if (!hasJournaledToday) journalingStreakDays--;
        }
    }
    
    // Check achievements
    const unlockedAchievements = new Set<string>();
    if (sessions.length > 0) unlockedAchievements.add('first-timer');
    if (streakDays >= 2) unlockedAchievements.add('study-buddy');
    if (sessions.some(s => s.focusRating >= 4)) unlockedAchievements.add('focused-mind');
    if (sessions.some(s => s.totalMinutes >= 5)) unlockedAchievements.add('quick-learner');
    if (sessions.some(s => s.totalMinutes >= 60)) unlockedAchievements.add('time-master');
    if (streakDays >= 3) unlockedAchievements.add('daily-devotee');
    const uniqueSubjects = new Set(sessions.map(s => s.subject));
    if (uniqueSubjects.size >= 3) unlockedAchievements.add('variety-star');
    if (sessions.filter(s => s.learningNote).length >= 3) unlockedAchievements.add('note-taker');
    if (journalingStreakDays >= 3) unlockedAchievements.add('reflector');
    
    const achievementsList = ACHIEVEMENTS_DATA.map(ach => ({
        ...ach,
        unlocked: unlockedAchievements.has(ach.id),
    }));

    return {
      currentStreak: {
        streak: STREAKS_DATA[Math.min(streakDays, STREAKS_DATA.length - 1)],
        days: streakDays,
      },
      stats: { todayMinutes, weeklyMinutes, avgFocus, favoriteSubject },
      achievements: achievementsList,
      journalingStreak: journalingStreakDays
    };
  }, [sessions, t]);


  const value: AppContextType = {
    user,
    setUser,
    sessions,
    setSessions,
    achievements,
    currentStreak,
    journalingStreak,
    stats,
    addSession,
    isLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
