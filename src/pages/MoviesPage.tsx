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
import { useFavoriteStore } from '../store/favoriteStore';
import { useToastStore } from '../store/toastStore';
import { GENRES, STATUS_LABELS, type Movie } from '../types/movie';

export default function MoviesPage() {
  const { movies, isLoading, isError, retry } = useMovies();
  const favoriteIds = useFavoriteStore((state) => state.favoriteIds);
  const { filters, setFilter, visible, resultCount, page, pageCount, setPage } = useMovieFilters(movies, favoriteIds);
  const toggleWatched = useMovieStore((s) => s.toggleWatched);
  const showToast = useToastStore((s) => s.show);
  const [pendingDelete, setPendingDelete] = useState<Movie | null>(null);

  const toggle = (movie: Movie) =>
    toggleWatched(movie.id).catch(() => showToast(`Could not update “${movie.title}”.`));

  if (isLoading) return <Spinner label="Loading movies…" />;
  if (isError) return <ErrorMessage message="We could not load your movies." onRetry={() => void retry()} />;

  return (
    <>
      <PageHeader title="Movies">
        <Link to="/movies/new" className="btn btn-primary">＋ Add a film</Link>
      </PageHeader>
      <p style={{ marginTop: '-1.1rem' }}>Your collection, all in one place. Search, sort and keep track of what to watch next.</p>

      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <FormField id="search" label="Search title or director">
          {(props) => (
            <input {...props} type="search" value={filters.search} onChange={(e) => setFilter('search', e.target.value)} />
          )}
        </FormField>
        <FormField id="filter-genre" label="Genre">
          {(props) => (
            <select {...props} value={filters.genre} onChange={(e) => setFilter('genre', e.target.value)}>
              <option value="all">All genres</option>
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="filter-status" label="Status">
          {(props) => (
            <select {...props} value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
              <option value="all">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          )}
        </FormField>
        <FormField id="filter-favorites" label="Favourites">
          {(props) => (
            <select {...props} value={filters.favorites} onChange={(e) => setFilter('favorites', e.target.value as 'all' | 'favorites')}>
              <option value="all">All movies</option>
              <option value="favorites">Favourites only</option>
            </select>
          )}
        </FormField>
        <FormField id="sort" label="Sort by">
          {(props) => (
            <select {...props} value={filters.sort} onChange={(e) => setFilter('sort', e.target.value as SortKey)}>
              <option value="title">Title (A–Z)</option>
              <option value="year-desc">Newest first</option>
              <option value="rating-desc">Highest rated</option>
            </select>
          )}
        </FormField>
      </form>

      <h2 aria-live="polite" style={{ marginTop: '1.8rem' }}>
        {resultCount} {resultCount === 1 ? 'movie' : 'movies'}
      </h2>

      {resultCount === 0 ? (
        <EmptyState title="No movies found">
          <p>Change your search or filters, mark a movie as a favourite, or add a new movie.</p>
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

      {pageCount > 1 && (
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
