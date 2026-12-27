import { GENRES, STATUS_LABELS, type Genre, type MovieInput, type WatchStatus } from '../types/movie';

/** Form values are kept as strings, which is what inputs give us. */
export interface MovieFormValues {
  title: string;
  poster: string;
  director: string;
  year: string;
  genre: Genre;
  runtime: string;
  status: WatchStatus;
  rating: string;
  notes: string;
}

export type FormErrors<T> = Partial<Record<keyof T, string>>;

export const emptyMovieForm: MovieFormValues = {
  title: '', poster: '', director: '', year: '', genre: GENRES[0], runtime: '', status: 'to-watch', rating: '', notes: '',
};

const isWholeNumberBetween = (value: string, min: number, max: number) => {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return false;
  const n = Number(trimmed);
  return Number.isSafeInteger(n) && n >= min && n <= max;
};

const isValidPoster = (value: string) => {
  const poster = value.trim();
  if (!poster) return true;
  if (/[\u0000-\u001F\u007F]/.test(poster) || poster.includes('\\')) return false;

  // Only allow HTTP(S) URLs or local public-asset paths; reject unsafe schemes
  // such as javascript: and protocol-relative URLs.
  if (/^[a-z][a-z\d+.-]*:/i.test(poster)) {
    try {
      const url = new URL(poster);
      return (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.hostname);
    } catch {
      return false;
    }
  }

  return !poster.startsWith('//') && !poster.split('/').includes('..');
};

export function validateMovie(values: MovieFormValues): FormErrors<MovieFormValues> {
  const errors: FormErrors<MovieFormValues> = {};
  const maxYear = new Date().getFullYear() + 5;
  const title = values.title.trim();
  const director = values.director.trim();
  const notes = values.notes.trim();

  if (!title) errors.title = 'Enter a title.';
  else if (title.length > 100) errors.title = 'Title must be 100 characters or fewer.';
  else if (/[\u0000-\u001F\u007F]/.test(title)) errors.title = 'Title contains invalid characters.';

  if (!director) errors.director = 'Enter a director name.';
  else if (director.length < 2) errors.director = 'Director name must be at least 2 characters.';
  else if (director.length > 80) errors.director = 'Director name must be 80 characters or fewer.';
  else if (/[\u0000-\u001F\u007F]/.test(director)) errors.director = 'Director name contains invalid characters.';

  if (!isValidPoster(values.poster)) errors.poster = 'Enter a valid HTTP(S) image URL or local image path.';
  if (!isWholeNumberBetween(values.year, 1888, maxYear)) errors.year = `Enter a whole year from 1888 to ${maxYear}.`;
  if (!isWholeNumberBetween(values.runtime, 1, 600)) errors.runtime = 'Enter a whole runtime from 1 to 600 minutes.';
  if (!GENRES.includes(values.genre)) errors.genre = 'Select a valid genre.';
  if (!(values.status in STATUS_LABELS)) errors.status = 'Select a valid watch status.';

  if (values.status === 'watched' && values.rating.trim() && !isWholeNumberBetween(values.rating, 1, 10))
    errors.rating = 'Rating must be a whole number from 1 to 10.';
  if (notes.length > 300) errors.notes = 'Notes must be 300 characters or fewer.';
  return errors;
}

export const toMovieInput = (values: MovieFormValues): MovieInput => ({
  title: values.title.trim(),
  poster: values.poster.trim(),
  director: values.director.trim(),
  year: Number(values.year),
  genre: values.genre,
  runtime: Number(values.runtime),
  status: values.status,
  rating: values.status === 'watched' && values.rating ? Number(values.rating) : null,
  notes: values.notes.trim(),
});

export interface LoginValues {
  username: string;
  password: string;
}

export function validateLogin({ username, password }: LoginValues): FormErrors<LoginValues> {
  const errors: FormErrors<LoginValues> = {};
  if (username.trim().length < 3) errors.username = 'Username must be at least 3 characters.';
  if (password.length < 6) errors.password = 'Password must be at least 6 characters.';
  return errors;
}
