import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDisplayTime(minutes: number, t: (key: string, params?: Record<string, string|number>) => string): string {
  if (minutes < 1) {
    return `0 ${t('min')}`;
  }
  if (minutes < 60) {
    return `${minutes} ${t('min')}`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} ${t('hr')}`;
  }
  return `${hours} ${t('hr')} ${remainingMinutes} ${t('min')}`;
}
