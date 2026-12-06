// One shared Axios instance for all API calls.
import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Interceptor: runs before EVERY request and adds the JWT if the user is logged in.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Helper to pull a readable message out of an Axios error.
export const getErrorMessage = (err) =>
  err.response?.data?.message || 'Something went wrong. Please try again.';

export default api;
