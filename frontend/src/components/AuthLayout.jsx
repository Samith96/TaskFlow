// Shared layout for Login and Register: a brand panel on the left (large screens only)
// and the form on the right.
import { motion } from 'framer-motion';
import { Check, ListChecks } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import LoginBackdrop from './LoginBackdrop.jsx';

// Fake tasks shown in the brand panel purely as decoration.
const SAMPLE = [
  { title: 'Prepare interview answers', done: true, tag: 'High', dot: 'bg-high' },
  { title: 'Push project to GitHub', done: true, tag: 'Medium', dot: 'bg-medium' },
  { title: 'Practice system design', done: false, tag: 'Low', dot: 'bg-low' },
];

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* ----- Left: brand panel ----- */}
      <section className="relative isolate hidden flex-col justify-between overflow-hidden bg-[#2a2478] p-12 text-white lg:flex">
        <LoginBackdrop />

        <div className="flex items-center gap-2.5 text-xl font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
            <ListChecks size={22} />
          </span>
          TaskFlow
        </div>

        <div className="space-y-4">
          {SAMPLE.map((t, i) => (
            // Outer element: entrance animation (slides up once, one after another)
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 0.5, ease: 'easeOut' }}
              style={{ marginLeft: i % 2 ? 40 : 0 }}
            >
              {/* Inner element: gentle endless floating motion */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                className="flex max-w-sm items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur"
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                    t.done ? 'border-white bg-white text-[#2a2478]' : 'border-white/40'
                  }`}
                >
                  {t.done && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={`flex-1 font-medium ${t.done ? 'text-white/60 line-through' : ''}`}>{t.title}</span>
                <span className="flex items-center gap-1.5 text-xs text-white/70">
                  <span className={`h-2 w-2 rounded-full ${t.dot}`} />
                  {t.tag}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <p className="max-w-sm text-lg font-semibold leading-snug text-white/90">
          Plan your day, tick things off, and keep every task in one place.
        </p>
      </section>

      {/* ----- Right: form ----- */}
      <section className="relative grid place-items-center px-5 py-12">
        {/* Soft colour wash at the top, only on phones/tablets where the brand panel is hidden */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand/15 to-transparent lg:hidden" />

        <div className="absolute right-5 top-5">
          <ThemeToggle />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mb-8 mt-2 text-muted">{subtitle}</p>
          {children}
          <p className="mt-6 text-center text-sm text-muted">{footer}</p>
        </motion.div>
      </section>
    </main>
  );
}