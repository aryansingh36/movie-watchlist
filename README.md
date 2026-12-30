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
## How to login 

1. enter any name or username as you like. (ex - "aryan").

2.Make sure the password is at least 6 characters long. (ex-123456)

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

## Commit History

| No. | Date | Hash | Commit message |

| 1 | 22 Dec 2026 | edeaa1f | Movie watchlist Project |
| 2 | 22 Dec 2026 | 8284f9a | Restyled navbar |
| 3 | 24 Dec 2026 | f5a8d1d | updated the ui design to modern minimalist desgin |
| 4 | 27 Dec 2026 | cb764dd | Removed old poster web link with poster folder |
| 5 | 27 Dec 2026 | 588f802 | Changed color palette to a new one |
| 6 | 27 Dec 2026 | d8eb3b1 | Improved validation rules and input checks |
| 7 | 27 Dec 2026 | ce4f187 | added movie sorting functionality |
| 8 | 27 Dec 2026 | d75183a | improved empty and error status |
| 9 | 27 Dec 2026 | ac4fb37 | added favorite movie functionality |
| 10 | 27 Dec 2026 | ad884e3 | updated the new readme.md file |
| 11 | 30 Dec 2026 | 467e6b7 | Fix poster paths in movie data create table to enter in readme |

## Security limitations

Authentication is simulated in the browser and does not protect real server-side data. The demo login should not be used as production authentication. A production application should authenticate users on a server and use appropriately secured sessions, such as `HttpOnly`, `Secure` and `SameSite` cookies.

## Screenshot of pages 

Home page :
![alt text](image.png)
![alt text](image-1.png)

My films page:
where you can perform CRUD operations
![alt text](image-2.png)
![alt text](image-3.png)

login page:
![alt text](image-4.png)

## Reflection

I built a Movie Watchlist, a React and TypeScript single page application for
recording films to watch and films already watched. I chose this domain because
[your reason].

I used Claude as permitted by the module's AI policy. It helped me in generating some of the
initial code and helped with later changes and troubleshooting.
I used it mostly to deal with poster segment and deployment of the project on the github. Moreover, I used claude to generate a live gitHub link as it was completely new to me. 

Through this project I learned [two things you can explain in your own words,
for example how protected routes work or why movies are kept in a Zustand store].
The part I found hardest to understand was [which part, and what helped].

Authentication is only simulated. A fake token is stored in sessionStorage, so it
survives a page refresh and is cleared when the tab closes. However, any script
running on the page could read it, which makes it vulnerable to cross-site
scripting (XSS). Because all checks happen in the browser, they can also be
bypassed. A real application would verify users on a server and use a secure,
HttpOnly cookie.

With more time, I would save changes permanently using a backend, since they are
currently lost on refresh. I would also use api keys for movie details such as their posters, release date and ratings, instead of creating a array of movie details and manually entering every single detail. That would save a lot of time and would make program more reliable. 

Claude was used to generate the initial code, help with layout changes, diagnose
deployment and poster problems, and solve issues regarding live gitHub deployment.

## AI tool use declaration

**Tool:** Claude (Anthropic)

| Date | What I asked for | How Claude helped | Effect on code |

| 22 Dec 2026 | Explain the project topics | Read the coursework brief and listed the domains | None |
| 22 Dec 2026 | explain me the working of a movie-watchlist site.| Gave me a details about what is a movie watchlist and what things it must have.  | No effect on code yet |
| 22 Dec 2026 | how do i add poster for the movies ? can i use api keys, check cwk description and let me know. | Explained TMDB API keys; then moved movie data to a JSON file and added poster display without an API | Data, service, card, form, pages, styles and tests |
| 22 Dec 2026 | Restyle the navbar and centre the title | Wrote the bottom navbar, icons and CSS | Layout, NavIcon and stylesheet |
| 22 Dec 2026 | Plan commits and deployment | Suggested a commit plan and GitHub Pages steps; explained a Layout file error | Guidance only |
| 27 Dec 2026 | Explain duplicate data folders | Explained source files and build output | None |
| 30 Dec 2026 | Republish the site | Explained redeployment and how to check GitHub Actions | None |
| 30 Dec 2026 | Fix missing posters | Read my public repository, found the wrong poster paths and tested the fix on a copy; I applied it | Poster paths in movies.json |
| 30 Dec 2026 | Create this AI log | Drafted this table | README only |

I also asked short questions about the brief, login rules, single page applications and what a watchlist does.

