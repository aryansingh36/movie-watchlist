import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { DeleteMovieDialog } from '../components/DeleteMovieDialog';
import { EmptyState, ErrorMessage, Spinner } from '../components/Feedback';
import { MoviePoster } from '../components/MoviePoster';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useMovies } from '../hooks/useMovies';

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, isLoading, isError, retry } = useMovies();
  const [confirming, setConfirming] = useState(false);
  const movie = movies.find((m) => m.id === id);

  if (isLoading) return <Spinner label="Loading movie…" />;
  if (isError) return <ErrorMessage message="We could not load this movie." onRetry={() => void retry()} />;
  if (!movie)
    return (
      <EmptyState title="Movie not found">
        <Link to="/movies">Back to movies</Link>
      </EmptyState>
    );

  return (
    <article>
      <PageHeader title={movie.title}>
        <StatusBadge status={movie.status} />
      </PageHeader>
      <div className="detail-poster">
        <MoviePoster title={movie.title} poster={movie.poster} />
      </div>
      <dl className="details">
        <dt>Director</dt><dd>{movie.director}</dd>
        <dt>Year</dt><dd>{movie.year}</dd>
        <dt>Genre</dt><dd>{movie.genre}</dd>
        <dt>Runtime</dt><dd>{movie.runtime} minutes</dd>
        <dt>Rating</dt><dd>{movie.rating === null ? 'Not rated' : `${movie.rating}/10`}</dd>
        <dt>Notes</dt><dd>{movie.notes || 'No notes yet'}</dd>
      </dl>
      <div className="actions">
        <Link to="/movies" className="btn btn-secondary">Back</Link>
        <Link to={`/movies/${movie.id}/edit`} className="btn btn-primary">Edit</Link>
        <Button variant="danger" onClick={() => setConfirming(true)}>Delete</Button>
      </div>
      {confirming && (
        <DeleteMovieDialog movie={movie} onClose={() => setConfirming(false)} onDeleted={() => navigate('/movies')} />
      )}
    </article>
  );
}
