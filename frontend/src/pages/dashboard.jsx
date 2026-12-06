// Main screen: shows the task list and lets the user add / edit / delete tasks.
import { useEffect, useState } from 'react';
import { useAuth } from '../context/authcontext.jsx';
import api, { getErrorMessage } from '../api';
import TaskForm from '../components/taskform.jsx';
import TaskItem from '../components/taskitem.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'done'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Load tasks once when the page opens (empty dependency array = run once).
  useEffect(() => {
    api
      .get('/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // CREATE: send to API, then add the saved task to the top of local state.
  const addTask = async (data) => {
    try {
      const res = await api.post('/tasks', data);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // UPDATE: replace the changed task in local state with the server's version.
  const updateTask = async (id, changes) => {
    try {
      const res = await api.put(`/tasks/${id}`, changes);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // DELETE: remove from the server, then filter it out of local state.
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // Derived data: compute the visible list from state instead of storing it twice.
  const visible = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.completed : !t.completed
  );
  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container">
      <header className="topbar">
        <h1>TaskFlow</h1>
        <div>
          <span className="muted">Hi, {user.name}</span>
          <button className="btn btn-ghost" onClick={logout}>Log out</button>
        </div>
      </header>

      <TaskForm onAdd={addTask} />

      {error && <p className="error">{error}</p>}

      <div className="filters">
        {['all', 'active', 'done'].map((f) => (
          <button
            key={f}
            className={`chip ${filter === f ? 'chip-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span className="muted">{doneCount} of {tasks.length} done</span>
      </div>

      {loading ? (
        <p className="center-text">Loading tasks…</p>
      ) : visible.length === 0 ? (
        <p className="center-text muted">No tasks here yet. Add your first one above.</p>
      ) : (
        <ul className="task-list">
          {visible.map((task) => (
            <TaskItem key={task._id} task={task} onUpdate={updateTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}
    </div>
  );
}
