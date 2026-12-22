import type { Movie, MovieInput } from '../types/movie';

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`;
const DELAY_MS = import.meta.env.MODE === 'test' ? 0 : 400;

const respond = <T>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), DELAY_MS));

/**
 * The only place the app gets or changes movie data.
 * Reads come from public/data/movies.json. Changes are simulated.
 */
export const movieService = {
  getAll: async (): Promise<Movie[]> => {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Could not load movies: ${response.status}`);
    return respond((await response.json()) as Movie[]);
  },
  create: (input: MovieInput): Promise<Movie> => respond({ ...input, id: crypto.randomUUID() }),
  update: (id: string, input: MovieInput): Promise<Movie> => respond({ ...input, id }),
  remove: (id: string): Promise<string> => respond(id),
};
