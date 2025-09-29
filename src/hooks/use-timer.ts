"use client";

import { useState, useRef, useCallback, useEffect } from 'react';
import type { Session } from '@/lib/types';

export const useTimer = (
  studyDurationMinutes: number, 
  breakDurationMinutes: number,
  onSessionEnd: (data: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => void
) => {
  const [mode, setMode] = useState<'study' | 'break'>('study');
  const [time, setTime] = useState(studyDurationMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isBreakPending, setIsBreakPending] = useState(false);

  const countRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);
  const totalStudySecondsRef = useRef(0);
  const cycleCountRef = useRef(0);

  // Effect to reset time when durations change
  useEffect(() => {
    if (!isActive) {
      setTime(studyDurationMinutes * 60);
    }
  }, [studyDurationMinutes, isActive]);


  const handleStart = useCallback(() => {
    setIsActive(true);
    setIsPaused(false);
    setTime(studyDurationMinutes * 60);
    setMode('study');
    startTimeRef.current = Date.now();
    totalStudySecondsRef.current = 0;
    cycleCountRef.current = 0;
    setIsBreakPending(false);

    countRef.current = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);
  }, [studyDurationMinutes]);

  const handlePause = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    setIsPaused(true);
  }, []);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    countRef.current = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);
  }, []);

  const handleReset = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    setIsActive(false);
    setIsPaused(false);
    setIsBreakPending(false);
    setMode('study');
    setTime(studyDurationMinutes * 60);
    totalStudySecondsRef.current = 0;
    cycleCountRef.current = 0;
  }, [studyDurationMinutes]);

  const handleEnd = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    
    // Add remaining study time if the session is ended during a study period
    if (mode === 'study' && isActive) {
      const elapsedInCurrentStudy = (studyDurationMinutes * 60) - time;
      totalStudySecondsRef.current += elapsedInCurrentStudy;
    }

    const sessionData = {
        startTime: startTimeRef.current,
        endTime: Date.now(),
        pauseEvents: [], 
        totalStudySeconds: totalStudySecondsRef.current,
    };
    
    onSessionEnd(sessionData);
    handleReset();
  }, [mode, isActive, time, studyDurationMinutes, handleReset, onSessionEnd]);

  const startBreak = () => {
    setIsBreakPending(false);
    setMode('break');
    setTime(breakDurationMinutes * 60);
    // Timer is already running, no need to start a new interval
  };

  const skipBreak = () => {
    setIsBreakPending(false);
    handleEnd();
  }

  useEffect(() => {
    if (time <= 0 && isActive) {
      if (mode === 'study') {
        if (countRef.current) clearInterval(countRef.current);
        totalStudySecondsRef.current += studyDurationMinutes * 60;
        cycleCountRef.current++;
        setIsBreakPending(true);
        setIsPaused(true);
      } else { // mode === 'break'
        setMode('study');
        setTime(studyDurationMinutes * 60);
      }
    }
  }, [time, isActive, mode, studyDurationMinutes, breakDurationMinutes]);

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
    isBreakPending,
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleReset,
    startBreak,
    skipBreak,
  };
};
