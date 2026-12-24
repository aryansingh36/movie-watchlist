import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MoviePoster } from './MoviePoster';
import { StatusBadge } from './StatusBadge';

interface MovieCardProps {
  movie: Movie;
  actions?: ReactNode;
}

export function MovieCard({ movie, actions }: MovieCardProps) {
  return (
    <article className="card">
      <Link to={`/movies/${movie.id}`} className="poster-wrap" aria-label={`View ${movie.title}`}>
        <MoviePoster title={movie.title} poster={movie.poster} />
      </Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '.4rem', marginTop: '.75rem' }}>
        <p className="card-meta">{movie.year} · {movie.genre}</p>
        <StatusBadge status={movie.status} />
      </div>
      <h3><Link to={`/movies/${movie.id}`}>{movie.title}</Link></h3>
      <p className="card-meta">Directed by {movie.director}</p>
      {actions && <div className="actions">{actions}</div>}
    </article>
  );
}
