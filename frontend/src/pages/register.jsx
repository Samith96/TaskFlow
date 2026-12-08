import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { getErrorMessage } from '../api';
import AuthLayout from '../components/AuthLayout.jsx';
import Field from '../components/Field.jsx';
import FormError from '../components/FormError.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  // One state object for the whole form; each input updates its own key via its "name".
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="It takes less than a minute."
      footer={
        <>
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-brand hover:underline">Log in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormError message={error} />
        <Field label="Name" icon={User} name="name" autoComplete="name" placeholder="Your name"
          value={form.name} onChange={handleChange} required />
        <Field label="Email" icon={Mail} name="email" type="email" autoComplete="email" placeholder="you@example.com"
          value={form.email} onChange={handleChange} required />
        <Field
          label="Password" icon={Lock} name="password" type={showPassword ? 'text' : 'password'}
          autoComplete="new-password" placeholder="At least 6 characters" minLength={6}
          value={form.password} onChange={handleChange} required
          right={
            <button type="button" onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'} className="btn-ghost !p-2">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
        <button className="btn-primary w-full" disabled={submitting}>
          {submitting && <Loader2 size={18} className="animate-spin" />}
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}