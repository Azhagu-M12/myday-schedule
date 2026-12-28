import { CATEGORY_STYLES, PRIORITY_STYLES, formatTime, formatDayLabel } from '@/lib/utils';
import type { Task } from '@/types';
import { Check, Clock } from 'lucide-react';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskRow({ task, onToggle, onDelete }: TaskRowProps) {
  const cat = CATEGORY_STYLES[task.category];
  const prio = PRIORITY_STYLES[task.priority];

  return (
    <li
      className={`group relative flex items-start gap-3 rounded-2xl border border-cream-300 bg-white/80
        p-4 pl-5 shadow-soft transition hover:shadow-lifted animate-fade-up
        ${task.completed ? 'opacity-60' : ''}`}
    >
      <span className={`absolute left-0 top-4 bottom-4 w-1 rounded-full ${prio.bar}`} aria-hidden />

      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
        onClick={() => onToggle(task.id)}
        className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 transition
          ${
            task.completed
              ? 'border-sage-500 bg-sage-500 text-white'
              : 'border-nude-300 bg-white text-transparent hover:border-nude-500 hover:bg-cream-100'
          }`}
      >
        <Check size={14} strokeWidth={3} className="transition-transform duration-200" />
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-[15px] font-medium leading-snug text-mocha-800 transition
            ${task.completed ? 'line-through decoration-mocha-300' : ''}`}
        >
          {task.title}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cat.chip}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${cat.dot}`} aria-hidden />
            {task.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${prio.chip}`}
          >
            {task.priority}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-medium text-mocha-500">
            <Clock size={11} aria-hidden />
            {formatDayLabel(task.datetime)} · {formatTime(task.datetime)}
          </span>
        </div>
      </div>

      <button
        type="button"
        aria-label={`Delete "${task.title}"`}
        onClick={() => onDelete(task.id)}
        className="mt-0.5 rounded-lg p-1.5 text-mocha-200 opacity-100 transition hover:bg-terra-100 hover:text-terra-600
          md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        </svg>
      </button>
    </li>
  );
}
