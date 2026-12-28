import { useMemo, useState } from 'react';
import type { Task } from '@/types';
import { sortByTime } from '@/lib/utils';
import TaskRow from '@/components/TaskRow';
import { ClipboardList, CalendarDays, CheckCircle2 } from 'lucide-react';

type Filter = 'All' | 'Pending' | 'Completed';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
}

export default function TaskList({ tasks, onToggle, onDelete, onClearCompleted }: TaskListProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const [confirming, setConfirming] = useState(false);

  const today = useMemo(() => sortByTime(tasks.filter((t) => isTodayTask(t))), [tasks]);
  const upcoming = useMemo(() => sortByTime(tasks.filter((t) => !isTodayTask(t))), [tasks]);

  const matchesFilter = (t: Task) =>
    filter === 'All' || (filter === 'Completed' ? t.completed : !t.completed);

  const todayShown = today.filter(matchesFilter);
  const upcomingShown = upcoming.filter(matchesFilter);
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-cream-300 bg-white/70 p-1 shadow-soft">
          {(['All', 'Pending', 'Completed'] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                filter === f
                  ? 'bg-mocha-600 text-cream-50 shadow-soft'
                  : 'text-mocha-500 hover:text-mocha-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => (confirming ? (onClearCompleted(), setConfirming(false)) : setConfirming(true))}
          onBlur={() => setConfirming(false)}
          disabled={completedCount === 0}
          className={`text-xs font-semibold transition sm:text-sm ${
            completedCount === 0
              ? 'cursor-not-allowed text-mocha-200'
              : confirming
                ? 'rounded-lg bg-terra-100 px-3 py-1.5 text-terra-600'
                : 'text-mocha-400 underline decoration-nude-300 underline-offset-4 hover:text-terra-600'
          }`}
        >
          {confirming ? 'Tap again to confirm' : 'Clear Completed'}
        </button>
      </div>

      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mt-5 space-y-6">
          {todayShown.length > 0 && (
            <Group icon={<ClipboardList size={15} aria-hidden />} label="Today" count={todayShown.length}>
              <ul className="space-y-2.5">
                {todayShown.map((t) => (
                  <TaskRow key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
                ))}
              </ul>
            </Group>
          )}

          {upcomingShown.length > 0 && (
            <Group icon={<CalendarDays size={15} aria-hidden />} label="Upcoming" count={upcomingShown.length}>
              <ul className="space-y-2.5">
                {upcomingShown.map((t) => (
                  <TaskRow key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
                ))}
              </ul>
            </Group>
          )}

          {todayShown.length === 0 && upcomingShown.length === 0 && (
            <p className="rounded-2xl border border-dashed border-nude-200 bg-white/50 px-4 py-8 text-center text-sm text-mocha-400">
              No {filter === 'All' ? '' : filter.toLowerCase()} tasks in this view.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function Group({
  icon,
  label,
  count,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2.5 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-wider text-mocha-500">
        <span className="text-nude-500">{icon}</span>
        {label}
        <span className="rounded-full bg-cream-200 px-2 py-0.5 text-[10px] text-mocha-600">{count}</span>
      </h3>
      {children}
    </div>
  );
}

function isTodayTask(t: Task): boolean {
  const d = new Date(t.datetime);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function EmptyState() {
  return (
    <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-nude-200 bg-white/50 px-6 py-14 text-center">
      <CheckCircle2 size={40} className="text-nude-300" aria-hidden />
      <p className="mt-4 font-display text-lg text-mocha-700">Your day is clear</p>
      <p className="mt-1 max-w-xs text-sm text-mocha-400">
        Add your first reminder with the form and it will show up here, sorted by time.
      </p>
    </div>
  );
}
