import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar.jsx';
import AppRoutes from './routes.jsx';
import { useAuthStore } from './store/authStore.js';

function AppShell() {
  const { pathname } = useLocation();
  const initializeSession = useAuthStore((s) => s.initializeSession);
  const hideGlobalNav = pathname === '/' || pathname.startsWith('/course');

  useEffect(() => {
    initializeSession();
  }, [initializeSession]);

  return (
    <>
      {!hideGlobalNav && <Navbar />}
      <AppRoutes />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#11192c',
            color: '#f1f5f9',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          },
        }}
      />
    </BrowserRouter>
  );
}
