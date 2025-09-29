"use client";

import { useState } from 'react';
import { Play, Pause, StopCircle, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PostSessionDialog } from './post-session-dialog';
import type { Session } from '@/lib/types';
import { useTimer } from '@/hooks/use-timer';
import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/utils';

export function Timer() {
  const { t } = useLanguage();
  const {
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
  } = useTimer();
  const [showDialog, setShowDialog] = useState(false);
  const [sessionData, setSessionData] = useState<Omit<Session, 'id' | 'displayTime' | 'totalMinutes'> | null>(null);

  const onEnd = () => {
    const data = handleEnd();
    if(data) {
        setSessionData(data);
        setShowDialog(true);
    }
  };

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleDialogClose = () => {
    setShowDialog(false);
    setSessionData(null);
  }
  
  const onBreakEnd = () => {
    handleEndBreak();
  }

  return (
    <>
      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-8 flex flex-col items-center justify-center gap-8">
          <div className="text-center">
            <p className={cn("text-lg text-muted-foreground", isOnBreak && "text-accent")}>
              {isOnBreak ? t('break_time') : t('study_session')}
            </p>
            <div className={cn(
                "font-bold text-7xl md:text-8xl tabular-nums tracking-tighter",
                isOnBreak ? "text-accent" : "text-primary"
            )}>
              {formatTime(isOnBreak ? breakTime : time)}
            </div>
          </div>
          <div className="flex w-full justify-center gap-4">
            {!isActive ? (
              <Button size="lg" className="w-48" onClick={handleStart}>
                <Play className="mr-2 h-5 w-5" /> {t('start')}
              </Button>
            ) : isOnBreak ? (
                <Button size="lg" variant="outline" className="w-48" onClick={onBreakEnd}>
                    <Play className="mr-2 h-5 w-5" /> {t('end_break')}
                </Button>
            ) : (
              <>
                <Button size="lg" variant="outline" className="w-32" onClick={isPaused ? handleResume : handlePause}>
                  {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
                  {isPaused ? t('resume') : t('pause')}
                </Button>
                 <Button size="lg" variant="secondary" className="w-32" onClick={handleStartBreak}>
                  <Coffee className="mr-2 h-5 w-5" /> {t('take_a_break')}
                </Button>
                <Button size="lg" variant="destructive" className="w-32" onClick={onEnd}>
                  <StopCircle className="mr-2 h-5 w-5" /> {t('end')}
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
    </>
  );
}
