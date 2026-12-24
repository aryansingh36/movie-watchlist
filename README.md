# frame. — Movie Watchlist

A React + TypeScript single page app for tracking movies (5COSC026W coursework).

**Deployed URL:** _add after deploying_

## Setup
```bash
npm install
npm run dev     # open the URL shown, ending /movie-watchlist/
npm test        # Vitest + React Testing Library (config in vite.config.ts)
npm run build
```
Demo login: any username (3+ characters) and any made-up password (6+ characters).

## Deploy to GitHub Pages
1. Set `base` in `vite.config.ts` to `/<your-repository-name>/`.
2. Run `npm run deploy` (publishes `dist/` to the `gh-pages` branch).
3. On GitHub: Settings > Pages > Deploy from branch > `gh-pages`.

`HashRouter` is used so refreshing a sub-route does not give a 404 on static hosting.

## Features
- Add, view, edit and delete movies, with delete confirmation
- Search, genre and status filters, sorting, pagination
- Controlled forms with field-level validation
- Simulated login, protected routes, logout, 30 minute token expiry
- Loading, error and empty states, toast messages, error boundary, lazy loaded pages
- Optimistic "watched" toggle with rollback

## Structure
`components/`, `pages/`, `hooks/`, `services/`, `store/`, `types/`, `utils/`, `tests/` under `src/`.

## Data
Movies are in `public/data/movies.json` (an array) and are read with `fetch()` in `src/services/movieService.ts`.
Poster images go in `public/posters/`, named as in each record's `poster` field.

Each record: `id`, `title`, `poster`, `director`, `year`, `genre`, `runtime` (minutes),
`status` (`to-watch` | `watching` | `watched`), `rating` (1-10 or `null`), `notes`.

Changes are held in memory and are lost on refresh.

## State
- **Zustand:** movies and their load status, the login session, toast messages.
- **useState:** form values, filters, page number, whether a dialog is open.
- Movies live in one store so every page sees changes immediately. TanStack Query was not used.

## Security limitations
Authentication runs only in the browser, so it can be bypassed and protects no real data. The fake token is
kept in `sessionStorage`: it survives a refresh and is cleared when the tab closes, but any script on the page
can read it, so an XSS flaw would expose it. A real app would verify users on a server and prefer an
`HttpOnly`, `Secure`, `SameSite` cookie.

## Screenshots
_Add your own screenshots of Home, Movies, the form and Login._

## Reflection
_Write 250-400 words in your own words (see section 14 of the brief)._

## AI tools used
- **Tool:** Claude (Anthropic)
- **Purpose:** generated the initial project: components, pages, stores, styles, tests and this README draft
- **How much of the code was influenced:** almost all of the initial version. _Update this to describe your final submission._
