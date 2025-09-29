
"use client";

import { useState, useRef, useCallback, useEffect } from 'react';
import type { Session } from '@/lib/types';

export const useTimer = (
  onSessionEnd: (data: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => void
) => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const countRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);
  const totalStudySecondsRef = useRef(0);
  const pauseStartTimeRef = useRef(0);
  const totalPauseSecondsRef = useRef(0);


  const handleStart = useCallback(() => {
    setIsActive(true);
    setIsPaused(false);
    setTime(0);
    startTimeRef.current = Date.now();
    totalStudySecondsRef.current = 0;
    totalPauseSecondsRef.current = 0;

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
      totalPauseSecondsRef.current += pauseDuration;
    }
    
    countRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }, []);

  const handleReset = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    setIsActive(false);
    setIsPaused(false);
    setTime(0);
    totalStudySecondsRef.current = 0;
    totalPauseSecondsRef.current = 0;
  }, []);

  const handleEnd = useCallback(() => {
    if (countRef.current) clearInterval(countRef.current);
    
    if (isActive) {
        totalStudySecondsRef.current = time;
    }
    
    const sessionData = {
        startTime: startTimeRef.current,
        endTime: Date.now(),
        pauseEvents: [], 
        totalStudySeconds: totalStudySecondsRef.current - totalPauseSecondsRef.current,
    };
    
    onSessionEnd(sessionData);
    handleReset();
  }, [isActive, time, onSessionEnd, handleReset]);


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
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleReset,
  };
};
