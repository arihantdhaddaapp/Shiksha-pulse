
"use client";

import { useState } from 'react';
import { Play, Pause, StopCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PostSessionDialog } from './post-session-dialog';
import type { Session } from '@/lib/types';
import { useTimer } from '@/hooks/use-timer';
import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/utils';

export function Timer() {
  const { t } = useLanguage();
  const [showPostSessionDialog, setShowPostSessionDialog] = useState(false);
  const [sessionData, setSessionData] = useState<Omit<Session, 'id' | 'displayTime' | 'totalMinutes'> | null>(null);
  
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
    handleStart,
    handlePause,
    handleResume,
    handleEnd,
    handleReset,
  } = useTimer(onSessionEnd);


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
  
  const timerTitle = () => {
    return isPaused ? t('session_paused') : t('study_session');
  }

  return (
    <>
      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-8 flex flex-col items-center justify-center gap-8">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">
              {timerTitle()}
            </p>
            <div className="font-bold text-7xl md:text-8xl tabular-nums tracking-tighter text-primary">
              {formatTime(time)}
            </div>
          </div>
          <div className="flex w-full justify-center gap-4">
            {!isActive ? (
               <div className="flex items-center gap-2">
                <Button size="lg" className="w-48" onClick={handleStart}>
                    <Play className="mr-2 h-5 w-5" /> {t('start')}
                </Button>
              </div>
            ) : (
              <>
                <Button size="lg" variant="outline" className="w-32" onClick={isPaused ? handleResume : handlePause}>
                  {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
                  {isPaused ? t('resume') : t('pause')}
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
            open={showPostSessionDialog}
            onOpenChange={setShowPostSessionDialog}
            onClose={handleDialogClose}
            sessionData={sessionData}
        />
      )}
    </>
  );
}
