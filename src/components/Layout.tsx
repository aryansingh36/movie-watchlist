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
      {/* A button, not href="#main", because HashRouter uses the URL hash. */}
      <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
        Skip to main content
      </button>
      <header className="site-header">
        <Link to="/" className="brand">
          Movie Watchlist
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          {username ? (
            <Button variant="secondary" onClick={handleLogout}>
              Log out ({username})
            </Button>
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
      <footer>
        <p>Demo app: your changes are lost when you refresh the page.</p>
      </footer>
      <Toaster />
    </>
  );
}
