"use client";

import { useState, useRef, useCallback, useEffect } from 'react';

export const useTimer = (studyDurationMinutes: number, breakDurationMinutes: number) => {
  const [mode, setMode] = useState<'study' | 'break'>('study');
  const [time, setTime] = useState(studyDurationMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
        // Pause events are more complex with this model, so we simplify for now
        // A full implementation would require tracking pauses within each study/break cycle.
        pauseEvents: [], 
        totalStudySeconds: totalStudySecondsRef.current,
    };
    
    handleReset();

    return sessionData;
  }, [mode, isActive, time, studyDurationMinutes, handleReset]);

  useEffect(() => {
    if (time <= 0 && isActive) {
      if (mode === 'study') {
        totalStudySecondsRef.current += studyDurationMinutes * 60;
        cycleCountRef.current++;
        setMode('break');
        setTime(breakDurationMinutes * 60);
        // Add a notification or sound here if desired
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
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleReset,
  };
};
