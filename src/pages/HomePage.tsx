import { Link } from 'react-router-dom';
import { EmptyState, ErrorMessage, Spinner } from '../components/Feedback';
import { MovieCard } from '../components/MovieCard';
import { useMovies } from '../hooks/useMovies';

export default function HomePage() {
  const { movies, isLoading, isError, retry } = useMovies();
  const watched = movies.filter((m) => m.status === 'watched');
  const inProgress = movies.filter((m) => m.status === 'watching');

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Your personal cinema journal</p>
          <h1 id="home-title">A good film<br />stays with <span>you.</span></h1>
          <p>Keep the films you love close, track what you have watched, and save the stories you want to experience next.</p>
          <div className="hero-actions">
            <Link to="/movies" className="btn btn-primary">Explore your films <span aria-hidden="true">↗</span></Link>
            <Link to="/movies/new" className="btn btn-secondary">＋ Add a film</Link>
          </div>
          {!isLoading && !isError && (
            <div className="stats-row" aria-label="Your watchlist summary">
              <span className="stat"><strong>{movies.length}</strong> films saved</span>
              <span className="stat"><strong>{watched.length}</strong> watched</span>
              <span className="stat"><strong>{inProgress.length}</strong> in progress</span>
            </div>
          )}
        </div>
      </section>

      {isLoading && <Spinner label="Loading movies…" />}
      {isError && <ErrorMessage message="We could not load your movies." onRetry={() => void retry()} />}
      {!isLoading && !isError && (
        <section aria-labelledby="watched-heading">
          <div className="page-header" style={{ marginTop: '3.5rem', marginBottom: '1rem' }}>
            <div>
              <p className="eyebrow">The collection</p>
              <h2 id="watched-heading" style={{ margin: 0 }}>Watched movies</h2>
            </div>
            <Link to="/movies" className="btn btn-secondary">View all films ↗</Link>
          </div>
          {watched.length === 0 ? (
            <EmptyState title="No watched movies yet" />
          ) : (
            <ul className="grid">
              {watched.slice(0, 4).map((movie) => (
                <li key={movie.id}><MovieCard movie={movie} /></li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
