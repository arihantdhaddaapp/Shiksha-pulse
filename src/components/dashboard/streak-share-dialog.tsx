"use client";

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/utils';
import type { Streak } from '@/lib/types';
import { Share2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface StreakShareDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  streak: Streak;
  days: number;
}

export function StreakShareDialog({ isOpen, onOpenChange, streak, days }: StreakShareDialogProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    // navigator is only available in the browser.
    // We check for it in useEffect to prevent server-side rendering errors.
    if (navigator.share) {
      setCanShare(true);
    }
  }, []);

  const shareText = t('share_streak_text', { days });

  const handleShare = async () => {
    if (canShare) {
      try {
        await navigator.share({
          title: t('share_streak_title'),
          text: shareText,
        });
      } catch (error) {
        console.error(t('share_failed_error'), error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(shareText).then(() => {
        toast({
            title: t('copied_to_clipboard_title'),
            description: t('copied_to_clipboard_desc'),
        });
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader className="items-center">
          <div className="p-4 bg-primary/10 rounded-full w-fit">
            <streak.icon className={cn("w-16 h-16", streak.color)} />
          </div>
          <DialogTitle className="text-2xl pt-2">{streak.name}</DialogTitle>
          <DialogDescription className="text-base">{streak.description}</DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <p className="text-6xl font-bold">{days}</p>
          <p className="text-xl text-muted-foreground">{t('day_streak')}</p>
        </div>

        <DialogFooter className="sm:justify-center">
          <Button onClick={handleShare} size="lg">
            {canShare ? <Share2 className="mr-2" /> : <Copy className="mr-2" />}
            {canShare ? t('share_streak_button') : t('copy_text_button')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
