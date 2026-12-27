import { useMemo, useState } from 'react';
import type { Movie } from '../types/movie';

export const PAGE_SIZE = 6;
export type SortKey = 'title' | 'year-desc' | 'rating-desc';

const initial = { search: '', genre: 'all', status: 'all', sort: 'title' as SortKey };

export function useMovieFilters(movies: Movie[]) {
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = filters.search.trim().toLocaleLowerCase();
    return movies
      .filter(
        (movie) =>
          (movie.title.toLocaleLowerCase().includes(term) || movie.director.toLocaleLowerCase().includes(term)) &&
          (filters.genre === 'all' || movie.genre === filters.genre) &&
          (filters.status === 'all' || movie.status === filters.status),
      )
      .sort((a, b) => {
        if (filters.sort === 'year-desc') {
          return b.year - a.year || a.title.localeCompare(b.title);
        }
        if (filters.sort === 'rating-desc') {
          // Movies without a rating stay after rated movies.
          return (b.rating ?? -1) - (a.rating ?? -1) || a.title.localeCompare(b.title);
        }
        return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
      });
  }, [movies, filters]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  return {
    filters,
    setFilter: <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) => {
      setFilters((current) => ({ ...current, [key]: value }));
      setPage(1);
    },
    clearFilters: () => {
      setFilters(initial);
      setPage(1);
    },
    hasActiveFilters: filters.search.trim() !== '' || filters.genre !== 'all' || filters.status !== 'all',
    resultCount: filtered.length,
    visible: filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    page: currentPage,
    pageCount,
    setPage,
  };
}
