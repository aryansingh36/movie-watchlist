# frame. — Movie Watchlist

A React and TypeScript movie watchlist application for keeping track of films you want to watch and films you have already watched. The interface uses a modern, minimalist design and provides tools to browse, organise and manage a personal movie collection.

## Features

### Movie management
- Add new movies to the collection.
- View movie details and edit existing movie records.
- Delete movies with a confirmation dialog.
- Mark movies as watched or to-watch.
- Search movies by title or director.
- Filter movies by genre and watch status.
- Sort movies by title, release year or rating.
- Browse movie results with pagination.

### Favourites
- Mark and unmark movies as favourites using a heart control.
- Filter the collection to show favourite movies.
- Save favourite movie IDs in browser `localStorage`, so favourite selections remain after a page refresh.

### Collection dashboard
- Display the total number of movies in the collection.
- Display the number of watched movies.
- Display the number of movies remaining to watch.
- Show a selection of watched movies on the home page.

### Validation and feedback
- Validate movie details when adding or editing a movie.
- Show field-level validation feedback for invalid form values.
- Provide loading, error and empty states when movie data is being retrieved or when a search has no matches.
- Provide retry feedback when movie data cannot be loaded.
- Use toast messages and confirmation dialogs to communicate important actions.

### Authentication and application experience
- Simulated login with protected routes and logout.
- Demo session expiry after 30 minutes.
- Responsive page layout, reusable components and lazy-loaded pages.
- Updated UI colour palette based on dark blue-grey and light neutral tones.

## Tech stack

- **React** — user interface
- **TypeScript** — type-safe application code
- **Vite** — development server and build tooling
- **React Router** — client-side routing
- **Zustand** — application state management
- **Vitest** and **React Testing Library** — testing

## Getting started

### Requirements

- Node.js (use a current LTS release)
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL printed by Vite in the terminal.

### Run tests

```bash
npm test
```

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Deployment to GitHub Pages

1. Set the `base` option in `vite.config.ts` to the repository path, for example `'/movie-watchlist/'`.
2. Build and deploy the project:

   ```bash
   npm run deploy
   ```

3. In the GitHub repository, open **Settings → Pages** and select the `gh-pages` branch if it is not already configured.

The project uses `HashRouter` so client-side routes can be refreshed on static hosting without requiring server-side route configuration.

## Project structure

```text
src/
├── components/   # Reusable UI components
├── hooks/        # Reusable React hooks, filtering and movie loading
├── pages/        # Home, movies, login, detail and form pages
├── services/     # Movie data access
├── store/        # Zustand stores for movies, favourites, auth and toasts
├── tests/        # Application tests and test setup
├── types/        # TypeScript data types
└── utils/        # Validation and utility functions
```

## Movie data and persistence

The initial movie collection is loaded from `public/data/movies.json` through the movie service. Poster paths are stored in each movie record and corresponding poster images can be placed in `public/posters/`.

A movie record contains the following fields:

- `id`
- `title`
- `poster`
- `director`
- `year`
- `genre`
- `runtime` (minutes)
- `status` (`to-watch`, `watching` or `watched`)
- `rating` (1–10 or `null`)
- `notes`

The movie store keeps movie changes in application state; the current JSON-backed service does not provide a server database for saving movie edits between refreshes. Favourite selections are stored separately in browser `localStorage` and persist across refreshes on the same browser.

## State management

Zustand stores manage the movie collection, favourite movie IDs, authentication session and toast messages. React state is used for local interface state such as form values, filters, pagination and dialog visibility.

## Commit messages and feature updates

The following feature commit messages were used for the recent improvements:

| Commit | Commit message | Summary |
|---|---|---|
| 8 | `feat: add movie sorting functionality` | Added sorting by movie title, release year and rating. |
| 9 | `feat: improve empty and error states` | Improved feedback for empty search results and movie data loading failures. |
| 10 | `feat: add movie collection statistics` | Added total movie, watched movie and remaining-to-watch counts. |
| — | `feat: add favourite movies functionality` | Added favourite toggling, a favourites filter and persistent favourite selections. |

Other requested improvements include stronger validation for adding and editing movies, and the updated interface colour palette. Add their final Git commit messages to this table if they were committed separately.

## Security limitations

Authentication is simulated in the browser and does not protect real server-side data. The demo login should not be used as production authentication. A production application should authenticate users on a server and use appropriately secured sessions, such as `HttpOnly`, `Secure` and `SameSite` cookies.

## Screenshots

Add screenshots of the Home, Movies, Add/Edit Movie and Login pages here.

## Reflection

Add your own 250–400 word reflection here, following the coursework brief.

## AI tools used

Update this section to accurately describe the AI tools used during development, what they helped with, and which parts of the final code were reviewed, changed and tested by you.
