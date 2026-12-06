// Defines which page shows for which URL.
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx';
import Dashboard from './pages/dashboard.jsx';
import ProtectedRoute from './components/protectedroute.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Dashboard is only visible to logged-in users */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      {/* Any unknown URL goes back to the home page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
