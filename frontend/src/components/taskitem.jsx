// One row in the task list. Supports toggling done, inline editing and deleting.
import { useState } from 'react';

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  // Save the edited title; skip the API call if nothing changed.
  const saveEdit = () => {
    if (title.trim() && title !== task.title) onUpdate(task._id, { title });
    setEditing(false);
  };

  return (
    <li className={`task priority-${task.priority} ${task.completed ? 'task-done' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onUpdate(task._id, { completed: !task.completed })}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'active' : 'done'}`}
      />

      <div className="task-body">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
          />
        ) : (
          <>
            <span className="task-title">{task.title}</span>
            {task.description && <span className="muted">{task.description}</span>}
          </>
        )}
      </div>

      <span className="badge">{task.priority}</span>
      <button className="btn btn-ghost" onClick={() => setEditing(true)}>Edit</button>
      <button className="btn btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
    </li>
  );
}
