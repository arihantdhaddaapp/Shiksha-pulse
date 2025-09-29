"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/hooks/use-app';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/hooks/use-language';

interface PostSessionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  sessionData: {
    startTime: number;
    endTime: number;
    totalStudySeconds: number;
    pauseEvents: { pauseAt: number; resumeAt: number | null }[];
  };
}

export function PostSessionDialog({ open, onOpenChange, onClose, sessionData }: PostSessionDialogProps) {
  const { t } = useLanguage();
  const [focusRating, setFocusRating] = useState(0);
  const [learningNote, setLearningNote] = useState('');
  const [subject, setSubject] = useState('');
  const [userMood, setUserMood] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addSession } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const moodOptions = [
    { emoji: '😢', label: t('sad') },
    { emoji: '😴', label: t('tired') },
    { emoji: '😟', label: t('anxious') },
    { emoji: '😐', label: t('neutral') },
    { emoji: '😊', label: t('happy') },
    { emoji: '🤩', label: t('excited') },
  ];

  const handleSubmit = async () => {
    if (focusRating === 0 || !subject || !userMood) {
      toast({
        title: t('incomplete_form_title'),
        description: t('incomplete_form_desc'),
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const newSession = await addSession({
        ...sessionData,
        focusRating,
        learningNote,
        subject,
        userMood,
      });

      toast({
        title: t('session_saved_title'),
        description: t('session_saved_desc', { displayTime: newSession.displayTime, subject: newSession.subject, message: newSession.motivationalMessage || '' }),
      });

      onClose();
      router.push('/dashboard');
    } catch (error) {
      toast({
        title: t('error_title'),
        description: t('error_desc'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleDialogClose = (open: boolean) => {
    if (!open) {
      onClose();
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('great_work')}</DialogTitle>
          <DialogDescription>{t('log_your_session')}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-2">
            <Label htmlFor="subject">{t('what_subject_did_you_study')}</Label>
            <Input 
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t('subject_placeholder')}
            />
          </div>
          <div className="grid gap-2">
            <Label>{t('how_focused_were_you')}</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  onClick={() => setFocusRating(star)}
                  className={cn(
                    'h-8 w-8 cursor-pointer text-gray-300 transition-colors',
                    star <= focusRating && 'text-yellow-400'
                  )}
                  fill={star <= focusRating ? 'currentColor' : 'none'}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="learning-note">{t('what_did_you_learn')}</Label>
            <Textarea
              id="learning-note"
              value={learningNote}
              onChange={(e) => setLearningNote(e.target.value)}
              placeholder={t('learning_note_placeholder')}
              rows={4}
            />
          </div>
          <div className="grid gap-2">
              <Label>{t('how_do_you_feel')}</Label>
              <div className="flex justify-between gap-1">
                {moodOptions.map(({emoji, label}) => (
                  <button
                    key={emoji}
                    onClick={() => setUserMood(emoji)}
                    className={cn(
                      'flex flex-col items-center gap-1 p-2 rounded-lg transition-all w-1/6',
                      userMood === emoji ? 'bg-primary/20 scale-105' : 'hover:bg-accent/50'
                    )}
                  >
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-xs text-muted-foreground">{label}</span>
                  </button>
                ))}
              </div>
            </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('save_session')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
