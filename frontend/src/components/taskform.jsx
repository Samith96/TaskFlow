// Form for creating a task. Calls onAdd({ title, description, priority }) from the parent.
import { useState } from 'react';
import { Plus } from 'lucide-react';

// label + colour of each priority option (full class names so Tailwind can find them)
const PRIORITIES = [
  { id: 'low', label: 'Low', dot: 'bg-low' },
  { id: 'medium', label: 'Medium', dot: 'bg-medium' },
  { id: 'high', label: 'High', dot: 'bg-high' },
];

const inputClass =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/20';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // ignore empty titles
    onAdd({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('medium');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          className={inputClass}
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          aria-label="Task title"
        />
        <button className="btn-primary shrink-0">
          <Plus size={18} /> Add task
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className={inputClass}
          placeholder="Notes (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-label="Task notes"
        />
        {/* Segmented control for priority */}
        <div role="radiogroup" aria-label="Priority" className="flex shrink-0 rounded-xl bg-bg p-1">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p.id}
              role="radio"
              aria-checked={priority === p.id}
              onClick={() => setPriority(p.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                priority === p.id ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${p.dot}`} />
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}