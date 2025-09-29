"use client";

import { useState, useRef, useCallback, useEffect } from 'react';
import type { Session } from '@/lib/types';

export const useTimer = (
  breakReminderMinutes: number, 
  onSessionEnd: (data: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => void
) => {
  const [mode, setMode] = useState<'study' | 'break'>('study');
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isBreakReminderPending, setIsBreakReminderPending] = useState(false);

  const countRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);
  const totalStudySecondsRef = useRef(0);
  const pauseStartTimeRef = useRef(0);
  const totalPauseSecondsRef = useRef(0);
  const lastBreakTimeRef = useRef(0);


  const handleStart = useCallback(() => {
    setIsActive(true);
    setIsPaused(false);
    setTime(0);
    setMode('study');
    startTimeRef.current = Date.now();
    totalStudySecondsRef.current = 0;
    totalPauseSecondsRef.current = 0;
    lastBreakTimeRef.current = 0;
    setIsBreakReminderPending(false);

    countRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }, []);

  const handlePause = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    setIsPaused(true);
    pauseStartTimeRef.current = Date.now();
  }, []);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    if (pauseStartTimeRef.current > 0) {
      const pauseDuration = (Date.now() - pauseStartTimeRef.current) / 1000;
      if (mode === 'study') {
        totalPauseSecondsRef.current += pauseDuration;
      }
    }
    
    setMode('study'); // Always resume to study mode

    countRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }, [mode]);

  const handleReset = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    setIsActive(false);
    setIsPaused(false);
    setIsBreakReminderPending(false);
    setMode('study');
    setTime(0);
    totalStudySecondsRef.current = 0;
    totalPauseSecondsRef.current = 0;
    lastBreakTimeRef.current = 0;
  }, []);

  const handleEnd = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    
    if (isActive) {
      if (mode === 'study') {
        totalStudySecondsRef.current = time;
      } else { // if ending during a break, add study time up to the break start
        totalStudySecondsRef.current = lastBreakTimeRef.current;
      }
    }
    
    const sessionData = {
        startTime: startTimeRef.current,
        endTime: Date.now(),
        pauseEvents: [], 
        totalStudySeconds: totalStudySecondsRef.current - totalPauseSecondsRef.current,
    };
    
    onSessionEnd(sessionData);
    handleReset();
  }, [isActive, time, mode, onSessionEnd, handleReset]);

  const startBreak = () => {
    setIsBreakReminderPending(false);
    if(countRef.current) clearInterval(countRef.current);
    setMode('break');
    lastBreakTimeRef.current = time;
    setTime(0); // Reset timer for break
    setIsPaused(true); // Pause the break timer initially
    countRef.current = setInterval(() => {
        setTime(prev => prev + 1);
    }, 1000);
    setIsPaused(false);
  };

  const skipBreakReminder = () => {
    setIsBreakReminderPending(false);
    handleResume();
  }

  useEffect(() => {
    if (isActive && !isPaused && mode === 'study' && breakReminderMinutes > 0) {
        const reminderSeconds = breakReminderMinutes * 60;
        if (time > 0 && time % reminderSeconds === 0) {
            handlePause();
            setIsBreakReminderPending(true);
        }
    }
  }, [time, isActive, isPaused, mode, breakReminderMinutes, handlePause]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (countRef.current) clearInterval(countRef.current);
    };
  }, []);


  return {
    time,
    isActive,
    isPaused,
    mode,
    isBreakReminderPending,
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleReset,
    startBreak,
    skipBreakReminder,
  };
};
