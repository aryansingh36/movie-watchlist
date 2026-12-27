import { useEffect } from 'react';
import { useMovieStore } from '../store/movieStore';

/** Returns the movies and loads them the first time they are needed. */
export function useMovies() {
  const movies = useMovieStore((state) => state.movies);
  const loadStatus = useMovieStore((state) => state.loadStatus);
  const loadError = useMovieStore((state) => state.loadError);
  const loadMovies = useMovieStore((state) => state.loadMovies);

  useEffect(() => {
    if (loadStatus === 'idle') void loadMovies();
  }, [loadStatus, loadMovies]);

  return {
    movies,
    isLoading: loadStatus === 'idle' || loadStatus === 'loading',
    isError: loadStatus === 'error',
    errorMessage: loadError,
    retry: loadMovies,
  };
}
