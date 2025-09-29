"use client";

import { useState, useEffect } from 'react';
import { Play, Pause, StopCircle, Settings, Coffee, Bell } from 'lucide-react';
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
  const [showPostSessionDialog, setShowPostSessionDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(true);
  const [sessionData, setSessionData] = useState<Omit<Session, 'id' | 'displayTime' | 'totalMinutes'> | null>(null);
  
  const [breakReminderMinutes, setBreakReminderMinutes] = useState(25);

  const onSessionEnd = (data: Omit<Session, 'id' | 'displayTime' | 'totalMinutes'>) => {
    if(data && data.totalStudySeconds > 0) {
        setSessionData(data);
        setShowPostSessionDialog(true);
    } else {
        handleReset();
    }
  };

  const {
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
  } = useTimer(breakReminderMinutes, onSessionEnd);


  const onEnd = () => {
    handleEnd();
  };

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleDialogClose = () => {
    setShowPostSessionDialog(false);
    setSessionData(null);
    handleReset();
  }
  
  const handleSettingsSave = () => {
    handleReset();
    setShowSettingsDialog(false);
  }
  
  const timerTitle = () => {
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
                <Button size="lg" className="w-48" onClick={handleStart}>
                    <Play className="mr-2 h-5 w-5" /> {t('start')}
                </Button>
                 <Button size="lg" variant="outline" onClick={() => setShowSettingsDialog(true)}>
                    <Settings />
                </Button>
              </div>
            ) : (
              <>
                <Button size="lg" variant="outline" className="w-24" onClick={isPaused ? handleResume : handlePause}>
                  {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
                  {isPaused ? t('resume') : t('pause')}
                </Button>
                {mode === 'study' && (
                  <Button size="lg" variant="secondary" className="w-24" onClick={startBreak}>
                    <Coffee className="mr-2 h-5 w-5" /> {t('break_time')}
                  </Button>
                )}
                 {mode === 'break' && (
                  <Button size="lg" variant="secondary" className="w-24" onClick={handleResume}>
                    <Play className="mr-2 h-5 w-5" /> {t('resume')}
                  </Button>
                )}
                <Button size="lg" variant="destructive" className="w-24" onClick={onEnd}>
                  <StopCircle className="mr-2 h-5 w-5" /> {t('end')}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
      {sessionData && (
        <PostSessionDialog
            open={showPostSessionDialog}
            onOpenChange={setShowPostSessionDialog}
            onClose={handleDialogClose}
            sessionData={sessionData}
        />
      )}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('timer_settings')}</DialogTitle>
            <DialogDescription>{t('timer_settings_break_desc')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="break-reminder">{t('break_reminder_label')}</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="break-reminder"
                  type="number"
                  value={breakReminderMinutes}
                  onChange={(e) => setBreakReminderMinutes(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  min={1}
                />
                <span>{t('min')}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSettingsSave}>{t('save_and_reset')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isBreakReminderPending}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Bell /> {t('break_reminder_title')}</DialogTitle>
            <DialogDescription>{t('break_reminder_desc', {minutes: breakReminderMinutes})}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center gap-2">
            <Button onClick={startBreak}>{t('start_break')}</Button>
            <Button variant="outline" onClick={skipBreakReminder}>{t('continue_studying')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
