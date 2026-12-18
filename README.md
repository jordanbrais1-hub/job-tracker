# Job Tracker

A web app to track job applications from saved to offer, built with React 19 and TypeScript.

> **Status:** in development. The project structure, routing and base layout are in place.

## Tech stack

- React 19 with the React Compiler, TypeScript and Vite
- React Router and TanStack Query
- Tailwind CSS v4 and shadcn/ui
- Vitest and React Testing Library

## Getting started

Requires Node.js 22.12+ (developed with Node 24).

```bash
git clone https://github.com/jordanbrais1-hub/job-tracker.git
cd job-tracker
npm install
npm run dev
```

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
├── dashboard/      # Statistics
├── components/ui/  # shadcn/ui components
├── layouts/        # Shared page frame
├── lib/            # Shared helpers
├── router/         # Route definitions
└── test/           # Test setup
```

## Roadmap

- [x] Project setup
- [ ] Database and login (Supabase)
- [ ] Create, edit and delete applications
- [ ] Drag-and-drop board with optimistic updates
- [ ] Search and dashboard
- [ ] End-to-end tests and CI
