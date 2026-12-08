// Frontend entry point: Router + Auth + animation config + toast notifications.
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* reducedMotion="user": animations switch off for people who set "reduce motion" in their OS */}
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <App />
          {/* Toasts are the small pop-up messages (task added, deleted, errors...) */}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: { background: 'var(--surface)', color: 'var(--ink)', border: '1px solid var(--line)' },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
);