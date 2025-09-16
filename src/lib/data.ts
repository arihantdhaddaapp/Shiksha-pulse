import type { Streak, Achievement } from '@/lib/types';
import { Sparkles, Zap, Flame, Target, Rocket, Gem, Crown, Timer, BookCopy, Star, FastForward, Hourglass, CalendarDays, BookOpen, Repeat, StickyNote, BookText } from 'lucide-react';

export const STREAKS_DATA: Streak[] = [
  { level: 0, name: 'No Streak', description: 'Start studying to build your streak!', icon: Sparkles, color: 'text-slate-400' },
  { level: 1, name: 'First Spark', description: 'Every expert was once a beginner - you just started!', icon: Sparkles, color: 'text-green-500' },
  { level: 2, name: 'Building Momentum', description: 'Consistency is the key that unlocks potential.', icon: Zap, color: 'text-yellow-500' },
  { level: 3, name: 'Fire Starter', description: 'Three days of dedication - the habit is forming!', icon: Flame, color: 'text-orange-500' },
  { level: 4, name: 'Focus Builder', description: "Focus is your superpower - you're proving it daily.", icon: Target, color: 'text-blue-500' },
  { level: 5, name: 'Launch Mode', description: "Five days strong - you're ready for takeoff!", icon: Rocket, color: 'text-purple-500' },
  { level: 6, name: 'Consistency Gem', description: "Pressure makes diamonds - you're sparkling!", icon: Gem, color: 'text-pink-500' },
  { level: 7, name: 'Week Warrior', description: "Seven days of discipline - you're unstoppable!", icon: Crown, color: 'text-amber-500' },
];

export const ACHIEVEMENTS_DATA: Omit<Achievement, 'unlocked'>[] = [
    { id: 'first-timer', name: 'First Timer', description: 'Complete your first study session.', icon: Timer },
    { id: 'study-buddy', name: 'Study Buddy', description: 'Study 2 days in a row.', icon: CalendarDays },
    { id: 'focused-mind', name: 'Focused Mind', description: 'Achieve a 4+ star focus rating.', icon: Star },
    { id: 'quick-learner', name: 'Quick Learner', description: 'Complete a 5-minute session.', icon: FastForward },
    { id: 'time-master', name: 'Time Master', description: 'Complete a 1-hour session.', icon: Hourglass },
    { id: 'daily-devotee', name: 'Daily Devotee', description: 'Study every day for 3 days.', icon: BookCopy },
    { id: 'variety-star', name: 'Variety Star', description: 'Study 3 different subjects.', icon: BookOpen },
    { id: 'comeback-kid', name: 'Comeback Kid', description: 'Resume studying after missing a day.', icon: Repeat },
    { id: 'note-taker', name: 'Note Taker', description: 'Add learning notes to 3 sessions.', icon: StickyNote },
    { id: 'reflector', name: 'Reflector', description: 'Journal for 3 days in a row.', icon: BookText },
];
