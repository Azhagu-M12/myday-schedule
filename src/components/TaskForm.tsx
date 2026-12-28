import { useState } from 'react';
import type { Category, Priority, Task } from '@/types';
import { CATEGORIES, PRIORITIES, localDatetimeValue } from '@/lib/utils';
import { makeId } from '@/lib/storage';
import { Plus, CalendarClock } from 'lucide-react';

interface TaskFormProps {
  onAdd: (task: Task) => void;
  primeAudio: () => void;
}

export default function TaskForm({ onAdd, primeAudio }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Study');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [datetime, setDatetime] = useState(() => localDatetimeValue(new Date()));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Please give your task a title.');
      return;
    }
    if (!datetime) {
      setError('Please pick a date and time.');
      return;
    }
    setError('');
    onAdd({
      id: makeId(),
      title: trimmed,
      category,
      priority,
      datetime,
      completed: false,
      notified: false,
      createdAt: Date.now(),
    });
    setTitle('');
    primeAudio();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-cream-300 bg-white/70 p-6 shadow-soft backdrop-blur"
    >
      <h2 className="flex items-center gap-2 font-display text-lg font-medium text-mocha-800">
        <CalendarClock size={18} className="text-nude-500" aria-hidden />
        New Reminder
      </h2>

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="task-title" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mocha-500">
            Task title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g. Review data structures notes"
            className="input-field"
            maxLength={120}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="task-category" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mocha-500">
              Category
            </label>
            <select
              id="task-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="input-field"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="task-priority" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mocha-500">
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="input-field"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="task-datetime" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mocha-500">
            Date &amp; time
          </label>
          <input
            id="task-datetime"
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            className="input-field"
          />
        </div>

        {error && (
          <p className="rounded-lg bg-terra-100 px-3 py-2 text-xs font-medium text-terra-600" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full">
          <Plus size={16} aria-hidden />
          Add Reminder
        </button>
      </div>
    </form>
  );
}
