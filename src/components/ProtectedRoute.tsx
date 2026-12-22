import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isSessionValid, useAuthStore } from '../store/authStore';

export function ProtectedRoute() {
  const { token, expiresAt, logout } = useAuthStore();
  const location = useLocation();
  const valid = isSessionValid(token, expiresAt);

  // Log out when the token expires, even if the user stays on the page.
  useEffect(() => {
    if (!expiresAt) return;
    const timer = setTimeout(logout, Math.max(0, expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [expiresAt, logout]);

  return valid ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
