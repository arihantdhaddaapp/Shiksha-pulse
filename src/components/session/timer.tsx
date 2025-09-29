"use client";

import { useState, useEffect } from 'react';
import { Play, Pause, StopCircle, Settings, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PostSessionDialog } from './post-session-dialog';
import type { Session } from '@/lib/types';
import { useTimer } from '@/hooks/use-timer';
import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export function Timer() {
  const { t } = useLanguage();
  const [showDialog, setShowDialog] = useState(false);
  const [showSettings, setShowSettings] = useState(true);
  const [sessionData, setSessionData] = useState<Omit<Session, 'id' | 'displayTime' | 'totalMinutes'> | null>(null);
  
  const [studyMinutes, setStudyMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);

  const onSessionEnd = (data: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => {
    if(data && data.totalStudySeconds > 0) {
        setSessionData(data);
        setShowDialog(true);
    } else {
        handleReset();
    }
  };

  const {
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
  } = useTimer(studyMinutes, breakMinutes, onSessionEnd);


  const onEnd = () => {
    handleEnd();
  };

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleDialogClose = () => {
    setShowDialog(false);
    setSessionData(null);
    handleReset();
  }
  
  const handleSettingsSave = () => {
    handleReset();
    setShowSettings(false);
  }

  const handleStartClick = () => {
    handleStart();
  }
  
  const timerTitle = () => {
    if (isBreakPending) {
        return t('take_a_break');
    }
    if (mode === 'study') {
      return isPaused ? t('session_paused') : t('study_session');
    }
    return isPaused ? t('break_paused') : t('break_time');
  }

  return (
    <>
      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-8 flex flex-col items-center justify-center gap-8">
          <div className="text-center">
            <p className={cn(
              "text-lg text-muted-foreground",
              mode === 'break' && "text-accent"
            )}>
              {timerTitle()}
            </p>
            <div className={cn(
                "font-bold text-7xl md:text-8xl tabular-nums tracking-tighter",
                mode === 'break' ? "text-accent" : "text-primary"
            )}>
              {formatTime(time)}
            </div>
          </div>
          <div className="flex w-full justify-center gap-4">
            {!isActive ? (
               <div className="flex items-center gap-2">
                <Button size="lg" className="w-48" onClick={handleStartClick}>
                    <Play className="mr-2 h-5 w-5" /> {t('start')}
                </Button>
                 <Button size="lg" variant="outline" onClick={() => setShowSettings(true)}>
                    <Settings />
                </Button>
              </div>
            ) : (
              <>
                <Button size="lg" variant="outline" className="w-32" onClick={isPaused ? handleResume : handlePause} disabled={isBreakPending}>
                  {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
                  {isPaused ? t('resume') : t('pause')}
                </Button>
                <Button size="lg" variant="destructive" className="w-32" onClick={onEnd} disabled={isBreakPending}>
                  <StopCircle className="mr-2 h-5 w-5" /> {t('end')}
                </Button>
                 <Button size="lg" variant="secondary" onClick={handleReset} disabled={isBreakPending}>
                  <RotateCcw />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
      {sessionData && (
        <PostSessionDialog
            open={showDialog}
            onOpenChange={setShowDialog}
            onClose={handleDialogClose}
            sessionData={sessionData}
        />
      )}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('timer_settings')}</DialogTitle>
            <DialogDescription>{t('timer_settings_desc')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="study-duration">{t('study_duration')}</Label>
              <Input
                id="study-duration"
                type="number"
                value={studyMinutes}
                onChange={(e) => setStudyMinutes(Math.max(1, parseInt(e.target.value, 10) || 1))}
                min={1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="break-duration">{t('break_duration')}</Label>
              <Input
                id="break-duration"
                type="number"
                value={breakMinutes}
                onChange={(e) => setBreakMinutes(Math.max(1, parseInt(e.target.value, 10) || 1))}
                min={1}
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSettingsSave}>{t('save_and_reset')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isBreakPending}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('break_time')}</DialogTitle>
            <DialogDescription>{t('start_your_break_desc')}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center gap-2">
            <Button onClick={() => startBreak()}>{t('start_break')}</Button>
            <Button variant="outline" onClick={() => skipBreak()}>{t('skip_break_and_end')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </>
  );
}
