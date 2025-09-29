"use client";

import { useState, useRef, useCallback } from 'react';

export const useTimer = () => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [breakTime, setBreakTime] = useState(0);
  const countRef = useRef<NodeJS.Timeout | null>(null);
  const breakCountRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);
  const endTimeRef = useRef(0);
  const pauseEventsRef = useRef<{ pauseAt: number; resumeAt: number | null }[]>([]);

  const handleStart = useCallback(() => {
    setIsActive(true);
    setIsPaused(false);
    setTime(0);
    setBreakTime(0);
    setIsOnBreak(false);
    startTimeRef.current = Date.now();
    pauseEventsRef.current = [];
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  }, []);

  const clearTimers = () => {
    if (countRef.current) clearInterval(countRef.current);
    if (breakCountRef.current) clearInterval(breakCountRef.current);
  };

  const handlePause = useCallback(() => {
    if (countRef.current) {
      clearInterval(countRef.current);
    }
    setIsPaused(true);
    if(!isOnBreak) {
      pauseEventsRef.current.push({ pauseAt: Date.now(), resumeAt: null });
    }
  }, [isOnBreak]);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    const lastPauseEvent = pauseEventsRef.current[pauseEventsRef.current.length - 1];
    if (lastPauseEvent && !lastPauseEvent.resumeAt) {
      lastPauseEvent.resumeAt = Date.now();
    }
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  }, []);
  
  const handleStartBreak = useCallback(() => {
    handlePause();
    setIsOnBreak(true);
    setBreakTime(0);
    breakCountRef.current = setInterval(() => {
        setBreakTime(prev => prev + 1);
    }, 1000);
  }, [handlePause]);

  const handleEndBreak = useCallback(() => {
    if (breakCountRef.current) {
        clearInterval(breakCountRef.current);
    }
    setIsOnBreak(false);
    handleResume();
  }, [handleResume]);

  const handleEnd = useCallback(() => {
    clearTimers();
    endTimeRef.current = Date.now();

    const sessionData = {
        startTime: startTimeRef.current,
        endTime: endTimeRef.current,
        pauseEvents: pauseEventsRef.current,
    };

    // Reset state
    setIsActive(false);
    setIsPaused(false);
    setIsOnBreak(false);
    setTime(0);
    setBreakTime(0);
    startTimeRef.current = 0;
    endTimeRef.current = 0;
    pauseEventsRef.current = [];

    return sessionData;
  }, []);

  return {
    time,
    isActive,
    isPaused,
    isOnBreak,
    breakTime,
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleStartBreak,
    handleEndBreak,
  };
};
