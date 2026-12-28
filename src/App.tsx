import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Task } from '@/types';
import { loadTasks, saveTasks } from '@/lib/storage';
import { playChime, primeAudio, requestNotificationPermission, showNotification } from '@/lib/reminders';
import { isToday } from '@/lib/utils';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import ReminderToast from '@/components/ReminderToast';
import { Bell, BellRing, Sun, CheckCircle2, Sparkles } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [toasts, setToasts] = useState<Task[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'denied'
  );

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((task: Task) => {
    setTasks((prev) => [task, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const enableNotifications = async () => {
    primeAudio();
    const result = await requestNotificationPermission();
    setPermission(result);
  };

  // Reminder engine: checks every 15s for tasks whose time has arrived.
  const notifiedRef = useRef(new Set(tasks.filter((t) => t.notified).map((t) => t.id)));
  useEffect(() => {
    const check = () => {
      const now = Date.now();
      const due: Task[] = [];
      setTasks((prev) => {
        let changed = false;
        const next = prev.map((t) => {
          if (t.completed || t.notified) return t;
          const dueAt = new Date(t.datetime).getTime();
          if (Number.isNaN(dueAt) || dueAt > now || now - dueAt > 6 * 3_600_000) return t;
          changed = true;
          due.push(t);
          return { ...t, notified: true };
        });
        return changed ? next : prev;
      });
      if (due.length > 0) {
        setToasts((prev) => [...due.map(({ ...t }) => t), ...prev].slice(0, 3));
        playChime();
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          const first = due[0];
          showNotification('Reminder', `${first.title} — ${first.category}, ${first.priority} priority`);
        }
      }
    };
    check();
    const interval = setInterval(check, 15_000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    const todayTasks = tasks.filter((t) => isToday(t.datetime));
    const done = todayTasks.filter((t) => t.completed).length;
    return {
      today: todayTasks.length,
      done,
      remaining: todayTasks.length - done,
      total: tasks.length,
    };
  }, [tasks]);

  const todayLabel = new Date().toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-cream-50">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-nude-100/70 to-transparent"
        aria-hidden
      />

      <header className="relative mx-auto max-w-5xl px-4 pb-2 pt-10 sm:px-6 sm:pt-14">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-nude-500">
              <Sun size={13} aria-hidden />
              {todayLabel}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-mocha-900 sm:text-5xl">
              Daybreak
            </h1>
            <p className="mt-2 text-sm text-mocha-500 sm:text-base">
              Your personal schedule &amp; daily reminders.
            </p>
          </div>

          {permission !== 'granted' && (
            <button
              type="button"
              onClick={enableNotifications}
              className="btn-ghost flex-none animate-pulse-ring"
            >
              <BellRing size={15} aria-hidden />
              <span className="hidden sm:inline">Enable reminders</span>
              <span className="sm:hidden">Reminders</span>
            </button>
          )}
          {permission === 'granted' && (
            <span className="inline-flex flex-none items-center gap-2 rounded-xl border border-sage-100 bg-sage-100 px-3.5 py-2 text-xs font-semibold text-sage-600">
              <Bell size={14} aria-hidden />
              Alerts on
            </span>
          )}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          <StatCard label="Today" value={stats.today} icon={<Sparkles size={14} aria-hidden />} />
          <StatCard label="Remaining" value={stats.remaining} icon={<Sun size={14} aria-hidden />} />
          <StatCard label="Done" value={stats.done} icon={<CheckCircle2 size={14} aria-hidden />} />
        </div>
      </header>

      <main className="relative mx-auto grid max-w-5xl gap-8 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[360px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-8">
          <TaskForm onAdd={addTask} primeAudio={primeAudio} />
        </div>
        <div className="min-w-0">
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onClearCompleted={clearCompleted}
          />
        </div>
      </main>

      {toasts.map((t) => (
        <ReminderToast key={t.id} task={t} onClose={() => dismissToast(t.id)} />
      ))}
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-cream-300 bg-white/70 px-4 py-3.5 shadow-soft">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mocha-500">
        <span className="text-nude-500">{icon}</span>
        {label}
      </p>
      <p className="mt-1 font-display text-2xl text-mocha-800">{value}</p>
    </div>
  );
}

export default App;
