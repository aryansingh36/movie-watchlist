import { useEffect } from 'react';
import { useMovieStore } from '../store/movieStore';

/** Returns the movies and loads them the first time they are needed. */
export function useMovies() {
  const movies = useMovieStore((s) => s.movies);
  const loadStatus = useMovieStore((s) => s.loadStatus);
  const loadMovies = useMovieStore((s) => s.loadMovies);

  useEffect(() => {
    if (loadStatus === 'idle') void loadMovies();
  }, [loadStatus, loadMovies]);

  return {
    movies,
    isLoading: loadStatus === 'idle' || loadStatus === 'loading',
    isError: loadStatus === 'error',
    retry: loadMovies,
  };
}
