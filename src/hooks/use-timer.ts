"use client";

import { useState, useRef, useCallback } from 'react';

export const useTimer = () => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const countRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);
  const endTimeRef = useRef(0);
  const pauseEventsRef = useRef<{ pauseAt: number; resumeAt: number | null }[]>([]);

  const handleStart = useCallback(() => {
    setIsActive(true);
    setIsPaused(false);
    startTimeRef.current = Date.now();
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  }, []);

  const handlePause = useCallback(() => {
    if (countRef.current) {
      clearInterval(countRef.current);
    }
    setIsPaused(true);
    pauseEventsRef.current.push({ pauseAt: Date.now(), resumeAt: null });
  }, []);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    const lastPauseEvent = pauseEventsRef.current[pauseEventsRef.current.length - 1];
    if (lastPauseEvent) {
      lastPauseEvent.resumeAt = Date.now();
    }
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  }, []);

  const handleEnd = useCallback(() => {
    if (countRef.current) {
      clearInterval(countRef.current);
    }
    endTimeRef.current = Date.now();

    const sessionData = {
        startTime: startTimeRef.current,
        endTime: endTimeRef.current,
        pauseEvents: pauseEventsRef.current,
    };

    // Reset state
    setIsActive(false);
    setIsPaused(false);
    setTime(0);
    startTimeRef.current = 0;
    endTimeRef.current = 0;
    pauseEventsRef.current = [];

    return sessionData;
  }, []);

  return {
    time,
    isActive,
    isPaused,
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
  };
};
