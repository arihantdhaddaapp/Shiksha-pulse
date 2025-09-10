'use client';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Timer } from 'lucide-react';
import Link from 'next/link';

export function WelcomeHeader() {
  const { user } = useApp();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Welcome back, {user?.name.split(' ')[0] || 'Student'}!
        </h1>
        <p className="text-muted-foreground">Ready to make today count?</p>
      </div>
      <Link href="/session">
        <Button size="lg" className="w-full sm:w-auto">
          <Timer className="mr-2 h-5 w-5" />
          Start New Session
        </Button>
      </Link>
    </div>
  );
}
