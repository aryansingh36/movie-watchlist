export const GENRES = ['Action', 'Animation', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller'] as const;
export type Genre = (typeof GENRES)[number];

export const STATUS_LABELS = {
  'to-watch': 'To watch',
  watching: 'Watching',
  watched: 'Watched',
} as const;
export type WatchStatus = keyof typeof STATUS_LABELS;

export interface Movie {
  id: string;
  title: string;
  /** Path inside public/ (posters/name.jpg) or a full image URL */
  poster: string;
  director: string;
  year: number;
  genre: Genre;
  runtime: number;
  status: WatchStatus;
  /** 1-10, only set for watched movies */
  rating: number | null;
  notes: string;
}

export type MovieInput = Omit<Movie, 'id'>;
