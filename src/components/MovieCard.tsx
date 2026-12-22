import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MoviePoster } from './MoviePoster';

interface MovieCardProps {
  movie: Movie;
  actions?: ReactNode;
}

export function MovieCard({ movie, actions }: MovieCardProps) {
  return (
    <article className="card">
      <MoviePoster title={movie.title} poster={movie.poster} />
      <h3>
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h3>
      {actions && <div className="actions">{actions}</div>}
    </article>
  );
}
