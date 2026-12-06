// Global auth state using React Context, so any component can read the user
// and call login/logout without passing props down manually.
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check for an existing session

  // On first load: if a token is saved, ask the API who the user is.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem('token')) // token expired/invalid
      .finally(() => setLoading(false));
  }, []);

  // Save the token and user after a successful login/register.
  const saveSession = (data) => {
    localStorage.setItem('token', data.token);
    setUser({ _id: data._id, name: data.name, email: data.email });
  };

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    saveSession(res.data);
  };

  const register = async (name, email, password) => {
    const res = await api.post('/auth/register', { name, email, password });
    saveSession(res.data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook so components can simply call useAuth().
export const useAuth = () => useContext(AuthContext);
