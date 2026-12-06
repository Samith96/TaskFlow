// Wrapper that redirects visitors who are not logged in to /login.
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/authcontext.jsx';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="center-text">Loading…</p>; // wait for session check
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
