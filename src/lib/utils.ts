import type { Category, Priority, Task } from '@/types';

export const CATEGORIES: Category[] = ['Study', 'Coding', 'Fitness', 'Personal'];
export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];

export const CATEGORY_STYLES: Record<Category, { dot: string; chip: string }> = {
  Study: { dot: 'bg-nude-500', chip: 'bg-nude-100 text-mocha-700' },
  Coding: { dot: 'bg-mocha-500', chip: 'bg-cream-200 text-mocha-700' },
  Fitness: { dot: 'bg-sage-500', chip: 'bg-sage-100 text-sage-600' },
  Personal: { dot: 'bg-terra-500', chip: 'bg-terra-100 text-terra-600' },
};

export const PRIORITY_STYLES: Record<Priority, { chip: string; bar: string }> = {
  High: { chip: 'bg-terra-100 text-terra-600', bar: 'bg-terra-500' },
  Medium: { chip: 'bg-gold-100 text-gold-600', bar: 'bg-gold-500' },
  Low: { chip: 'bg-sage-100 text-sage-600', bar: 'bg-sage-500' },
};

export function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatDayLabel(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const dayDiff = Math.round(
    (new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() -
      new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) /
      86_400_000
  );
  if (dayDiff === 0) return 'Today';
  if (dayDiff === 1) return 'Tomorrow';
  if (dayDiff === -1) return 'Yesterday';
  return formatDate(iso);
}

export function localDatetimeValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export function toLocalDateInputValue(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function sortByTime(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => a.datetime.localeCompare(b.datetime));
}
