import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { movieService } from '../services/movieService';
import { useAuthStore } from '../store/authStore';
import { renderApp } from './renderApp';

const loginFirst = () => useAuthStore.getState().login('tester');

describe('authentication', () => {
  it('redirects a logged-out user, then returns them after login', async () => {
    const user = userEvent.setup();
    renderApp('/movies');
    const submit = await screen.findByRole('button', { name: 'Log in' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText('Username'), 'sam');
    await user.type(screen.getByLabelText('Password'), 'demo123');
    await user.click(submit);

    expect(await screen.findByRole('heading', { name: 'Movies' })).toBeInTheDocument();
  });
});

describe('movies', () => {
  it('filters the list by the search term', async () => {
    loginFirst();
    const user = userEvent.setup();
    renderApp('/movies');
    await user.type(await screen.findByLabelText('Search title or director'), 'nolan');

    expect(screen.getByRole('heading', { name: '2 movies' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Interstellar' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Parasite' })).not.toBeInTheDocument();
  });

  it('adds a movie', async () => {
    loginFirst();
    const user = userEvent.setup();
    renderApp('/movies/new');
    await user.type(await screen.findByLabelText('Title'), 'Alien');
    await user.type(screen.getByLabelText('Director'), 'Ridley Scott');
    await user.type(screen.getByLabelText('Release year'), '1979');
    await user.type(screen.getByLabelText('Runtime (minutes)'), '117');
    await user.click(screen.getByRole('button', { name: 'Add movie' }));

    expect(await screen.findByRole('link', { name: 'Alien' })).toBeInTheDocument();
  });

  it('pre-fills the edit form and shows a field error', async () => {
    loginFirst();
    const user = userEvent.setup();
    renderApp('/movies/1/edit');
    const year = await screen.findByLabelText('Release year');
    expect(screen.getByLabelText('Title')).toHaveValue('Inception');

    await user.clear(year);
    await user.type(year, '1500');
    await user.tab();

    expect(screen.getByText(/Enter a year from 1888/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  });

  it('asks for confirmation before deleting', async () => {
    loginFirst();
    const user = userEvent.setup();
    renderApp('/movies');
    await user.click(await screen.findByRole('button', { name: 'Delete Arrival' }));
    const dialog = screen.getByRole('dialog');
    expect(screen.getByRole('link', { name: 'Arrival' })).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(screen.queryByRole('link', { name: 'Arrival' })).not.toBeInTheDocument());
  });

  it('shows an error with a retry button when loading fails', async () => {
    vi.spyOn(movieService, 'getAll').mockRejectedValueOnce(new Error('offline'));
    const user = userEvent.setup();
    renderApp('/');
    await user.click(await screen.findByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('heading', { name: 'Watched movies' })).toBeInTheDocument();
  });
});
