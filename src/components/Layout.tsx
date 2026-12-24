import { Suspense, useRef } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from './Button';
import { ErrorBoundary } from './ErrorBoundary';
import { Spinner } from './Feedback';
import { Toaster } from './Toaster';

export function Layout() {
  const { username, logout } = useAuthStore();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
        Skip to main content
      </button>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Frame home">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>frame<span style={{ color: 'var(--accent)' }}>.</span></span>
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/movies">My films</NavLink>
          {username ? (
            <Button variant="secondary" onClick={handleLogout}>Log out</Button>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>
      <main ref={mainRef} tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<Spinner />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <footer><p>FRAME / A personal space for the films worth remembering.</p><p>Demo app · Changes reset when you refresh.</p></footer>
      <Toaster />
    </>
  );
}
