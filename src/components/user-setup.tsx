"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useApp } from '@/hooks/use-app';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export function UserSetup() {
  const { user, setUser, isLoading } = useApp();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    if (!user && !isLoading) {
      const storedName = localStorage.getItem('shiksha-pulse-user-name');
      if (storedName) {
        setUser({
            id: 'user',
            name: storedName,
            avatar: `https://i.pravatar.cc/150?u=${storedName}`,
            dailyGoalMinutes: 60,
        });
      } else {
        setIsOpen(true);
      }
    }
  }, [user, setUser, isLoading]);

  const handleSave = () => {
    if (name.trim()) {
      localStorage.setItem('shiksha-pulse-user-name', name.trim());
      setUser({
        id: 'user',
        name: name.trim(),
        avatar: `https://i.pravatar.cc/150?u=${name.trim()}`,
        dailyGoalMinutes: 60,
      });
      setIsOpen(false);
    }
  };

  if (isLoading && !user) {
    return (
        <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    )
  }

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>{t('welcome_title')}</DialogTitle>
          <DialogDescription>
            {t('welcome_desc')}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <Input
              id="name"
              placeholder={t('name_placeholder')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <Button type="button" onClick={handleSave} disabled={!name.trim()}>
            {t('save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
