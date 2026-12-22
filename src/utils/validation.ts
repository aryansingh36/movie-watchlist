import { GENRES, type Genre, type MovieInput, type WatchStatus } from '../types/movie';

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
  const n = Number(value);
  return value.trim() !== '' && Number.isInteger(n) && n >= min && n <= max;
};

export function validateMovie(values: MovieFormValues): FormErrors<MovieFormValues> {
  const errors: FormErrors<MovieFormValues> = {};
  const maxYear = new Date().getFullYear() + 5;
  const title = values.title.trim();

  if (!title) errors.title = 'Enter a title.';
  else if (title.length > 100) errors.title = 'Title must be 100 characters or fewer.';
  if (values.director.trim().length < 2) errors.director = 'Enter a director name of at least 2 characters.';
  if (!isWholeNumberBetween(values.year, 1888, maxYear)) errors.year = `Enter a year from 1888 to ${maxYear}.`;
  if (!isWholeNumberBetween(values.runtime, 1, 600)) errors.runtime = 'Enter a runtime from 1 to 600 minutes.';
  if (values.status === 'watched' && values.rating && !isWholeNumberBetween(values.rating, 1, 10))
    errors.rating = 'Rating must be a whole number from 1 to 10.';
  if (values.notes.length > 300) errors.notes = 'Notes must be 300 characters or fewer.';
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
