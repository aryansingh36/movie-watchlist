import { Link } from 'react-router-dom';
import { EmptyState, ErrorMessage, Spinner } from '../components/Feedback';
import { MovieCard } from '../components/MovieCard';
import { PageHeader } from '../components/PageHeader';
import { useMovies } from '../hooks/useMovies';

export default function HomePage() {
  const { movies, isLoading, isError, retry } = useMovies();
  const watched = movies.filter((m) => m.status === 'watched');

  return (
    <>
      <PageHeader title="Your movie watchlist">
        <Link to="/movies" className="btn btn-primary">Browse movies</Link>
      </PageHeader>
      {isLoading && <Spinner label="Loading movies…" />}
      {isError && <ErrorMessage message="We could not load your movies." onRetry={() => void retry()} />}
      {!isLoading && !isError && (
        <>
          <p>
            You have watched {watched.length} of {movies.length} movies.
          </p>
          <h2>Watched movies</h2>
          {watched.length === 0 ? (
            <EmptyState title="No watched movies yet" />
          ) : (
            <ul className="grid">
              {watched.map((movie) => (
                <li key={movie.id}>
                  <MovieCard movie={movie} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
