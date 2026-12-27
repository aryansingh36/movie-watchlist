import { create } from 'zustand';
import { movieService } from '../services/movieService';
import type { Movie, MovieInput } from '../types/movie';

type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface MovieState {
  movies: Movie[];
  loadStatus: LoadStatus;
  loadError: string | null;
  loadMovies: () => Promise<void>;
  addMovie: (input: MovieInput) => Promise<Movie>;
  updateMovie: (id: string, input: MovieInput) => Promise<void>;
  deleteMovie: (id: string) => Promise<void>;
  toggleWatched: (id: string) => Promise<void>;
}

const replace = (movies: Movie[], next: Movie) => movies.map((movie) => (movie.id === next.id ? next : movie));

export const useMovieStore = create<MovieState>()((set, get) => ({
  movies: [],
  loadStatus: 'idle',
  loadError: null,

  loadMovies: async () => {
    const { loadStatus } = get();
    if (loadStatus === 'loading' || loadStatus === 'success') return;
    set({ loadStatus: 'loading', loadError: null });
    try {
      const movies = await movieService.getAll();
      set({ movies, loadStatus: 'success', loadError: null });
    } catch {
      set({ loadStatus: 'error', loadError: 'Your movie collection could not be loaded. Check your connection and try again.' });
    }
  },

  addMovie: async (input) => {
    const created = await movieService.create(input);
    set((state) => ({ movies: [created, ...state.movies] }));
    return created;
  },

  updateMovie: async (id, input) => {
    const updated = await movieService.update(id, input);
    set((state) => ({ movies: replace(state.movies, updated) }));
  },

  deleteMovie: async (id) => {
    await movieService.remove(id);
    set((state) => ({ movies: state.movies.filter((movie) => movie.id !== id) }));
  },

  // Optimistic update: change the screen first, undo if the request fails.
  toggleWatched: async (id) => {
    const previous = get().movies.find((movie) => movie.id === id);
    if (!previous) return;
    const watched = previous.status !== 'watched';
    const next: Movie = {
      ...previous,
      status: watched ? 'watched' : 'to-watch',
      rating: watched ? previous.rating : null,
    };
    set((state) => ({ movies: replace(state.movies, next) }));
    try {
      await movieService.update(id, next);
    } catch (error) {
      set((state) => ({ movies: replace(state.movies, previous) }));
      throw error;
    }
  },
}));
