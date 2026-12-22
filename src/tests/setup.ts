import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import movies from '../../public/data/movies.json';
import { useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';

// jsdom does not implement these dialog methods.
HTMLDialogElement.prototype.showModal = function () { this.open = true; };
HTMLDialogElement.prototype.close = function () { this.open = false; };

// Tests do not use the network: fetch returns the real JSON file.
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(movies))));
});

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  useAuthStore.getState().logout();
  useMovieStore.setState({ movies: [], loadStatus: 'idle' });
});
