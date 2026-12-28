import { X, Bell } from 'lucide-react';
import type { Task } from '@/types';
import { CATEGORY_STYLES, formatTime } from '@/lib/utils';

export default function ReminderToast({
  task,
  onClose,
}: {
  task: Task;
  onClose: () => void;
}) {
  const cat = CATEGORY_STYLES[task.category];
  return (
    <div
      role="alert"
      className="fixed inset-x-4 bottom-4 z-50 flex items-start gap-3 rounded-2xl border border-nude-300 bg-mocha-800
        px-4 py-4 text-cream-50 shadow-lifted animate-fade-up sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      <span className={`mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full ${cat.chip}`}>
        <Bell size={16} aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-nude-300">
          Reminder · {formatTime(task.datetime)}
        </p>
        <p className="mt-0.5 truncate text-sm font-semibold">{task.title}</p>
        <p className="mt-0.5 text-xs text-cream-200/80">{task.category} · {task.priority} priority</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss reminder"
        className="rounded-lg p-1 text-cream-200/70 transition hover:bg-mocha-700 hover:text-white"
      >
        <X size={16} aria-hidden />
      </button>
    </div>
  );
}
