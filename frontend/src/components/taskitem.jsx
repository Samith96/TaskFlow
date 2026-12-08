// One task row: animated checkbox, inline editing, priority badge and delete.
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';

const DOTS = { low: 'bg-low', medium: 'bg-medium', high: 'bg-high' };

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  // Save the edit (skip the API call if nothing changed).
  const saveEdit = () => {
    if (title.trim() && title !== task.title) onUpdate(task._id, { title });
    else setTitle(task.title);
    setEditing(false);
  };

  // Enter = save, Escape = cancel
  const handleKey = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') {
      setTitle(task.title);
      setEditing(false);
    }
  };

  return (
    <motion.li
      layout /* neighbours glide into place when a task is added or removed */
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.18 } }}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm"
    >
      {/* Custom checkbox: the tick is "drawn" with an animated SVG path */}
      <button
        role="checkbox"
        aria-checked={task.completed}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'active' : 'done'}`}
        onClick={() => onUpdate(task._id, { completed: !task.completed })}
        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${
          task.completed ? 'border-brand bg-brand' : 'border-line hover:border-brand'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-on-brand" fill="none" stroke="currentColor"
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={false}
            animate={{ pathLength: task.completed ? 1 : 0, opacity: task.completed ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          />
        </svg>
      </button>

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKey}
            aria-label="Edit task title"
            className="w-full rounded-lg border border-brand bg-bg px-3 py-1.5 outline-none"
          />
        ) : (
          <>
            <p className={`break-words font-semibold transition-colors ${task.completed ? 'text-muted line-through' : ''}`}>
              {task.title}
            </p>
            {task.description && <p className="mt-0.5 break-words text-sm text-muted">{task.description}</p>}
          </>
        )}
      </div>

      <span className="hidden items-center gap-1.5 rounded-full bg-bg px-3 py-1 text-xs font-medium capitalize text-muted sm:flex">
        <span className={`h-2 w-2 rounded-full ${DOTS[task.priority]}`} />
        {task.priority}
      </span>

      <div className="flex shrink-0 gap-1">
        <button onClick={() => setEditing(true)} aria-label="Edit task" className="btn-ghost !px-2.5">
          <Pencil size={16} />
        </button>
        <button onClick={() => onDelete(task._id)} aria-label="Delete task"
          className="btn-ghost !px-2.5 hover:!bg-danger/10 hover:!text-danger">
          <Trash2 size={16} />
        </button>
      </div>
    </motion.li>
  );
}