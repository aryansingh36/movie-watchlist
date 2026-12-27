import { useMemo, useState } from 'react';
import type { Movie } from '../types/movie';

export const PAGE_SIZE = 6;
export type SortKey = 'title' | 'year-desc' | 'rating-desc';
type FavouriteFilter = 'all' | 'favorites';

const initial = {
  search: '',
  genre: 'all',
  status: 'all',
  sort: 'title' as SortKey,
  favorites: 'all' as FavouriteFilter,
};

export function useMovieFilters(movies: Movie[], favoriteIds: string[] = []) {
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = filters.search.trim().toLowerCase();
    return movies
      .filter(
        (m) =>
          (m.title.toLowerCase().includes(term) || m.director.toLowerCase().includes(term)) &&
          (filters.genre === 'all' || m.genre === filters.genre) &&
          (filters.status === 'all' || m.status === filters.status) &&
          (filters.favorites === 'all' || favoriteIds.includes(m.id)),
      )
      .sort((a, b) => {
        if (filters.sort === 'year-desc') return b.year - a.year;
        if (filters.sort === 'rating-desc') return (b.rating ?? 0) - (a.rating ?? 0);
        return a.title.localeCompare(b.title);
      });
  }, [movies, filters, favoriteIds]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  return {
    filters,
    setFilter: <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) => {
      setFilters((f) => ({ ...f, [key]: value }));
      setPage(1);
    },
    resultCount: filtered.length,
    visible: filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    page: currentPage,
    pageCount,
    setPage,
  };
}
