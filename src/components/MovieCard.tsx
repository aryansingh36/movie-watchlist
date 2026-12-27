import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { useFavoriteStore } from '../store/favoriteStore';
import { MoviePoster } from './MoviePoster';
import { StatusBadge } from './StatusBadge';

interface MovieCardProps {
  movie: Movie;
  actions?: ReactNode;
}

export function MovieCard({ movie, actions }: MovieCardProps) {
  const isFavorite = useFavoriteStore((state) => state.favoriteIds.includes(movie.id));
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);

  return (
    <article className="card">
      <div className="poster-container">
        <Link to={`/movies/${movie.id}`} className="poster-wrap" aria-label={`View ${movie.title}`}>
          <MoviePoster title={movie.title} poster={movie.poster} />
        </Link>
        <button
          type="button"
          className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
          onClick={() => toggleFavorite(movie.id)}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${movie.title} ${isFavorite ? 'from' : 'to'} favourites`}
          aria-pressed={isFavorite}
          title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>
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
