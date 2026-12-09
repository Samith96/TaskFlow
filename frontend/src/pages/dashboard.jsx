// Main screen: greeting + progress, add-task form, filter tabs and the animated task list.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ClipboardList, ListChecks, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import api, { getErrorMessage } from '../api';
import ThemeToggle from '../components/ThemeToggle.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskItem from '../components/TaskItem.jsx';
import DashboardBackdrop from '../components/DashboardBackdrop.jsx';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
];

// Greeting based on the visitor's local time.
const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Load tasks once when the page opens.
  useEffect(() => {
    api
      .get('/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => toast.error(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // CREATE
  const addTask = async (data) => {
    try {
      const res = await api.post('/tasks', data);
      setTasks((prev) => [res.data, ...prev]);
      toast.success('Task added');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  // UPDATE (title edit or done/not done)
  const updateTask = async (id, changes) => {
    try {
      const res = await api.put(`/tasks/${id}`, changes);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  // DELETE
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  // ----- Values calculated from state (not stored separately) -----
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const counts = { all: total, active: total - done, done };
  const visible = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.completed : !t.completed
  );

  const headline =
    total === 0 ? 'Add your first task' : done === total ? 'All caught up' : `${total - done} to go`;

  return (
   <div className="mx-auto max-w-3xl px-4 pb-20 pt-6">
  <DashboardBackdrop />
  {/* ----- Top bar ----- */}
      {/* ----- Top bar ----- */}
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-xl font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-on-brand">
            <ListChecks size={22} />
          </span>
          TaskFlow
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={logout} className="btn-ghost">
            <LogOut size={16} /> Log out
          </button>
        </div>
      </header>

      {/* ----- Greeting and progress ----- */}
      <section className="mb-6 rounded-2xl border border-line bg-surface p-6 shadow-sm">
        <p className="text-sm text-muted">{greeting()}, {user.name.split(' ')[0]}</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight">{headline}</h2>
        <div className="mt-5 flex items-center gap-4">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-bg">
            {/* The bar grows smoothly whenever the percentage changes */}
            <motion.div
              className="h-full rounded-full bg-brand"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
          <span className="w-24 text-right text-sm font-medium text-muted">{done} of {total} done</span>
        </div>
      </section>

      <TaskForm onAdd={addTask} />

      {/* ----- Filter tabs: the coloured pill slides between tabs (shared layoutId) ----- */}
      <div className="my-6 inline-flex rounded-xl border border-line bg-surface p-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`relative rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === f.id ? 'text-on-brand' : 'text-muted hover:text-ink'
            }`}
          >
            {filter === f.id && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-lg bg-brand"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{f.label} <span className="opacity-70">{counts[f.id]}</span></span>
          </button>
        ))}
      </div>

      {/* ----- List / loading / empty state ----- */}
      {loading ? (
        <div className="space-y-3" aria-label="Loading tasks">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[74px] animate-pulse rounded-2xl border border-line bg-surface" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-line py-16 text-center"
        >
          <ClipboardList size={36} className="mx-auto mb-3 text-muted" />
          <p className="font-semibold">{filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}</p>
          <p className="mt-1 text-sm text-muted">
            {filter === 'all' ? 'Type a title above and press Add task.' : 'Switch to All to see everything.'}
          </p>
        </motion.div>
      ) : (
        <ul className="space-y-3">
          {/* AnimatePresence lets a task play its exit animation before it disappears */}
          <AnimatePresence initial={false}>
            {visible.map((task) => (
              <TaskItem key={task._id} task={task} onUpdate={updateTask} onDelete={deleteTask} />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}