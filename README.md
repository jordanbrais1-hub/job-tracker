# Job Tracker

A web app to track job applications from saved to offer, built with React 19 and TypeScript.

> **Status:** in development. Accounts and the database schema are in place; the board comes next.

## Tech stack

- React 19 with the React Compiler, TypeScript and Vite
- React Router and TanStack Query
- Supabase (Postgres, authentication, row level security)
- React Hook Form, Zod and Zustand
- Tailwind CSS v4 and shadcn/ui
- Vitest and React Testing Library

## Getting started

Requires Node.js 22.12+ (developed with Node 24).

```bash
git clone https://github.com/jordanbrais1-hub/job-tracker.git
cd job-tracker
npm install
```

1. Create a free project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` and add your project URL and publishable key.
3. In the Supabase SQL editor, run the files in `supabase/migrations` in order.
4. In the authentication settings, set the site URL to `http://localhost:5173` and allow anonymous sign-ins (used by **Try demo**).
5. Start the app with `npm run dev`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run Oxlint |
| `npm test` | Run the tests in watch mode |
| `npm run preview` | Serve the production build locally |

## Project structure

Code is grouped by feature, so everything about one part of the app lives together.

```
src/
├── applications/   # Board and job applications: pages, types, helpers
├── auth/           # Login, register, session and route guards
├── dashboard/      # Statistics
├── components/     # Shared components (shadcn/ui in components/ui)
├── layouts/        # Shared page frame
├── lib/            # Shared helpers
├── router/         # Route definitions
└── test/           # Test setup
```

## Roadmap

- [x] Project setup
- [x] Database and login (Supabase)
- [ ] Create, edit and delete applications
- [ ] Drag-and-drop board with optimistic updates
- [ ] Search and dashboard
- [ ] End-to-end tests and CI
