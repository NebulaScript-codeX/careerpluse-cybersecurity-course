import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore.js';

export default function ProtectedRoute({
  children,
  requireEnrollment = false,
}) {
  const { token, enrolled, initialized, loading, autoLoginDemo } = useAuthStore();
  const [autoLoggingIn, setAutoLoggingIn] = useState(false);

  useEffect(() => {
    if (initialized && !loading && !token && !autoLoggingIn) {
      setAutoLoggingIn(true);
      autoLoginDemo().finally(() => setAutoLoggingIn(false));
    }
  }, [initialized, loading, token, autoLoggingIn, autoLoginDemo]);

  if (!initialized || loading || autoLoggingIn || !token) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem' }}>
        Loading demo student session...
      </div>
    );
  }

  if (requireEnrollment && !enrolled) {
    return <Navigate to="/enrollment" replace />;
  }

  return children;
}
