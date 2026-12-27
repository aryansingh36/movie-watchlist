import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { DeleteMovieDialog } from '../components/DeleteMovieDialog';
import { EmptyState, ErrorMessage, Spinner } from '../components/Feedback';
import { FormField } from '../components/FormField';
import { MovieCard } from '../components/MovieCard';
import { PageHeader } from '../components/PageHeader';
import { useMovieFilters, type SortKey } from '../hooks/useMovieFilters';
import { useMovies } from '../hooks/useMovies';
import { useMovieStore } from '../store/movieStore';
import { useToastStore } from '../store/toastStore';
import { GENRES, STATUS_LABELS, type Movie } from '../types/movie';

export default function MoviesPage() {
  const { movies, isLoading, isError, errorMessage, retry } = useMovies();
  const { filters, setFilter, clearFilters, hasActiveFilters, visible, resultCount, page, pageCount, setPage } = useMovieFilters(movies);
  const toggleWatched = useMovieStore((state) => state.toggleWatched);
  const showToast = useToastStore((state) => state.show);
  const [pendingDelete, setPendingDelete] = useState<Movie | null>(null);

  const toggle = (movie: Movie) =>
    toggleWatched(movie.id).catch(() => showToast(`Could not update “${movie.title}”. Please try again.`));

  if (isLoading) return <Spinner label="Loading your movie collection…" />;
  if (isError) return <ErrorMessage message={errorMessage ?? 'We could not load your movie collection. Please try again.'} onRetry={() => void retry()} />;

  return (
    <>
      <PageHeader title="Movies">
        <Link to="/movies/new" className="btn btn-primary">＋ Add a film</Link>
      </PageHeader>
      <p style={{ marginTop: '-1.1rem' }}>Your collection, all in one place. Search, sort and keep track of what to watch next.</p>

      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <FormField id="search" label="Search title or director">
          {(props) => (
            <input {...props} type="search" value={filters.search} onChange={(event) => setFilter('search', event.target.value)} />
          )}
        </FormField>
        <FormField id="filter-genre" label="Genre">
          {(props) => (
            <select {...props} value={filters.genre} onChange={(event) => setFilter('genre', event.target.value)}>
              <option value="all">All genres</option>
              {GENRES.map((genre) => <option key={genre}>{genre}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="filter-status" label="Status">
          {(props) => (
            <select {...props} value={filters.status} onChange={(event) => setFilter('status', event.target.value)}>
              <option value="all">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          )}
        </FormField>
        <FormField id="sort" label="Sort by">
          {(props) => (
            <select {...props} value={filters.sort} onChange={(event) => setFilter('sort', event.target.value as SortKey)}>
              <option value="title">Title (A–Z)</option>
              <option value="year-desc">Release year (newest first)</option>
              <option value="rating-desc">Rating (highest first)</option>
            </select>
          )}
        </FormField>
      </form>

      <h2 aria-live="polite" style={{ marginTop: '1.8rem' }}>
        {resultCount} {resultCount === 1 ? 'movie' : 'movies'} found
      </h2>

      {movies.length === 0 ? (
        <EmptyState title="Your collection is empty">
          <p>Add your first movie to start building your watchlist.</p>
          <Link to="/movies/new" className="btn btn-primary">＋ Add your first film</Link>
        </EmptyState>
      ) : resultCount === 0 ? (
        <EmptyState title="No movies match your search">
          <p>Try a different title or director, or adjust the genre and status filters.</p>
          {hasActiveFilters && <Button variant="secondary" onClick={clearFilters}>Clear search and filters</Button>}
        </EmptyState>
      ) : (
        <ul className="grid">
          {visible.map((movie) => (
            <li key={movie.id}>
              <MovieCard
                movie={movie}
                actions={
                  <>
                    <Button
                      variant="secondary"
                      onClick={() => void toggle(movie)}
                      aria-label={`${movie.status === 'watched' ? 'Unwatch' : 'Mark watched'}: ${movie.title}`}
                    >
                      {movie.status === 'watched' ? 'Unwatch' : 'Mark watched'}
                    </Button>
                    <Link to={`/movies/${movie.id}/edit`} className="btn btn-secondary" aria-label={`Edit ${movie.title}`}>
                      Edit
                    </Link>
                    <Button variant="danger" onClick={() => setPendingDelete(movie)} aria-label={`Delete ${movie.title}`}>
                      Delete
                    </Button>
                  </>
                }
              />
            </li>
          ))}
        </ul>
      )}

      {resultCount > 0 && pageCount > 1 && (
        <nav className="pagination" aria-label="Pagination">
          <Button variant="secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span>Page {page} of {pageCount}</span>
          <Button variant="secondary" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </nav>
      )}

      {pendingDelete && <DeleteMovieDialog movie={pendingDelete} onClose={() => setPendingDelete(null)} />}
    </>
  );
}
