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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface PostSessionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  sessionData: {
    startTime: number;
    endTime: number;
    pauseEvents: { pauseAt: number; resumeAt: number | null }[];
  };
}

const subjects = ["Mathematics", "Physics", "History", "Literature", "Computer Science"];
const moodOptions = ['😊', '😐', '😟', '😢', '😴', '🤩'];

export function PostSessionDialog({ open, onOpenChange, onClose, sessionData }: PostSessionDialogProps) {
  const [focusRating, setFocusRating] = useState(0);
  const [learningNote, setLearningNote] = useState('');
  const [subject, setSubject] = useState('');
  const [userMood, setUserMood] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addSession } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (focusRating === 0 || !subject || !userMood) {
      toast({
        title: "Incomplete Form",
        description: "Please select a subject, rate your focus, and choose your mood.",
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
        title: "Session Saved!",
        description: `${newSession.displayTime} of ${newSession.subject} logged. ${newSession.motivationalMessage}`,
      });

      onClose();
      router.push('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not save session. Please try again.",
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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Great work!</DialogTitle>
          <DialogDescription>Log your session to track your progress.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-2">
            <Label htmlFor="subject">Subject</Label>
            <Select onValueChange={setSubject} value={subject}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                    {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>How focused were you?</Label>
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
            <Label htmlFor="learning-note">One thing you learned (optional)</Label>
            <Textarea
              id="learning-note"
              value={learningNote}
              onChange={(e) => setLearningNote(e.target.value)}
              placeholder="e.g., The basics of differentiation..."
              maxLength={100}
            />
          </div>
          <div className="grid gap-2">
              <Label>How do you feel?</Label>
              <div className="flex justify-between gap-2">
                {moodOptions.map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setUserMood(mood)}
                    className={cn(
                      'text-3xl p-2 rounded-full transition-all',
                      userMood === mood ? 'bg-primary/20 scale-110' : 'hover:bg-accent/50'
                    )}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Session
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
