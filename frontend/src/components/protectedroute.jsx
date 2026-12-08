// Redirects visitors who are not logged in to /login.
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // While we check for a saved session, show a spinner instead of flashing the login page.
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center text-brand">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}