import { create } from 'zustand';

const STORAGE_KEY = 'movie-watchlist-favourites';

interface FavoriteState {
  favoriteIds: string[];
  toggleFavorite: (movieId: string) => void;
}

function readFavoriteIds(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === 'string') ? parsed : [];
  } catch {
    return [];
  }
}

export const useFavoriteStore = create<FavoriteState>((set) => ({
  favoriteIds: readFavoriteIds(),
  toggleFavorite: (movieId) => {
    set((state) => {
      const favoriteIds = state.favoriteIds.includes(movieId)
        ? state.favoriteIds.filter((id) => id !== movieId)
        : [...state.favoriteIds, movieId];

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
      } catch {
        // Keep the in-memory favourite state working if browser storage is unavailable.
      }

      return { favoriteIds };
    });
  },
}));
