import type { LucideIcon } from 'lucide-react';

export interface User {
  id: string;
  name: string;
  avatar: string;
  dailyGoalMinutes: number;
}

export interface Session {
  id: string;
  subject: string;
  startTime: number;
  endTime: number;
  pauseEvents: { pauseAt: number; resumeAt: number | null }[];
  totalMinutes: number;
  displayTime: string;
  focusRating: number;
  learningNote?: string;
  mood?: string;
  motivationalMessage?: string;
  userMood?: string;
}

export type Streak = {
  level: number;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
};

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  unlocked: boolean;
}
