import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDisplayTime(minutes: number, t: (key: string) => string): string {
  if (minutes < 1) {
    return `0 ${t('min') || 'min'}`;
  }
  if (minutes < 60) {
    return `${minutes} ${t('min') || 'min'}`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} ${t('hr') || 'hr'}`;
  }
  return `${hours} ${t('hr') || 'hr'} ${remainingMinutes} ${t('min') || 'min'}`;
}
