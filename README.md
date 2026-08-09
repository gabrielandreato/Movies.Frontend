# ClearMechanics Frontend

> This project was coded by hand. AI was used only to help with code review, answer doubts, and create documentation.

## Project structure

```
src/
├── app/                 # Redux store setup and typed hooks
│   ├── store.ts
│   └── hooks.ts
├── assets/              # Static assets (images, icons)
├── components/          # Shared/reusable UI components (layout, header, guards, language menu)
├── i18n/                # i18next configuration and translation files (en, es)
├── pages/                # Feature pages, one folder per page
│   ├── Login/
│   ├── Movies/
│   │   └── components/  # Components used only by the Movies page (table, filters, modal)
│   └── Actors/
├── routes/              # React Router route definitions
├── services/             # API access layer (axios calls per domain)
├── shared/               # Cross-cutting concerns: axios client, MUI theme, shared types
├── store/                # Redux slices, one folder per domain (auth, movies)
├── App.tsx
└── main.tsx              # Application entry point
```

## Libraries used

| Library | Purpose |
| --- | --- |
| [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | UI library and static typing |
| [Vite](https://vitejs.dev/) | Build tool / dev server |
| [MUI (Material UI)](https://mui.com/) | Component library and styling engine (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`) |
| [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) | Global state management |
| [React Router](https://reactrouter.com/) | Client-side routing |
| [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/) | Internationalization (English / Spanish) |
| [Axios](https://axios-http.com/) | HTTP client |
| [Jest](https://jestjs.io/) + [Testing Library](https://testing-library.com/) | Automated testing |
| [oxlint](https://oxc.rs/) | Linting |

## Requirements checklist

| Requirement | Example |
| --- | --- |
| React + TypeScript, functional components (no classes) | [`MoviesPage`](src/pages/Movies/MoviesPage.tsx) — a functional component (`export function MoviesPage()`) using hooks (`useState`, `useEffect`, `useCallback`) |
| Modern CSS solution (Styled Components-like) | [`LanguageMenu`](src/components/LanguageMenu.tsx) — uses MUI's `styled()` API (Emotion-based) to create the `LanguageMenuPaper` styled component |
| Component library (MUI) | [`MoviesPage`](src/pages/Movies/MoviesPage.tsx) — built with MUI components (`Stack`, `Button`, `Snackbar`, `Alert`, `CircularProgress`, etc.) |
| Global state management (Redux) | [`MoviesPage`](src/pages/Movies/MoviesPage.tsx) reads/dispatches through the [`moviesSlice`](src/store/movies/moviesSlice.ts) via `useAppDispatch`/`useAppSelector` |
| Automated tests | [`MoviesPage.test.tsx`](src/pages/Movies/MoviesPage.test.tsx) and [`MovieTable.test.tsx`](src/pages/Movies/components/MovieTable.test.tsx) render the components with a mocked store/service and assert their behavior |

## Simplifications

- **Fake authentication**: to keep the exercise focused on the frontend, login is simulated in [`authService.ts`](src/services/authService.ts) instead of calling a real auth endpoint. Use the following credentials to sign in:
  - Email: `admin@admin.com`
  - Password: `admin@1234`
- **Partial test coverage**: to optimize time, automated tests were only written for `MovieTable` and `MoviesPage`. For every other testable file, a `*.test.tsx.example` / `*.test.ts.example` file was added instead, showing how the test would be structured without being executed as part of the suite.

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (tested with v24)
- npm

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables. Create a `.env.local` file in the project root:

   ```bash
   VITE_API_BASE_URL=http://localhost:8080
   ```

   `VITE_API_BASE_URL` should point to the backend API. If omitted, it defaults to `http://localhost:8080`.

## Running the project

Start the development server:

```bash
npm run dev
```

The app will be available at the URL printed in the terminal (default `http://localhost:5173`).

## Other scripts

| Command | Description |
| --- | --- |
| `npm run build` | Type-checks and builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs oxlint |
| `npm test` | Runs the Jest test suite |
| `npm run test:watch` | Runs Jest in watch mode |
